package org.example.backend.service.impl;

import org.example.backend.model.dto.request.MessageReactionRequest;
import org.example.backend.model.dto.request.SendMessageRequest;
import org.example.backend.model.dto.response.ConversationResponse;
import org.example.backend.model.dto.response.MessageReactionResponse;
import org.example.backend.model.dto.response.MessageResponse;
import org.example.backend.model.dto.response.UserResponse;
import org.example.backend.model.entity.Messages;
import org.example.backend.model.entity.MessageReaction;
import org.example.backend.model.entity.Notifications;
import org.example.backend.model.entity.User;
import org.example.backend.model.enums.NotificationType;
import org.example.backend.repository.MessagesRepository;
import org.example.backend.repository.MessageReactionRepository;
import org.example.backend.repository.NotificationsRepository;
import org.example.backend.repository.UserRepository;
import org.example.backend.service.MessageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class MessageServiceImpl implements MessageService {

    @Autowired
    private MessagesRepository messagesRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private MessageReactionRepository messageReactionRepository;

    @Autowired
    private NotificationsRepository notificationsRepository;

    @Override
    public MessageResponse sendMessage(Authentication authentication, SendMessageRequest request) {
        String username = authentication.getName();
        User sender = userRepository.findByAccount_Username(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        User receiver = userRepository.findById(request.getReceiverId())
                .orElseThrow(() -> new RuntimeException("Receiver not found"));

        Messages message = new Messages();
        message.setSender(sender);
        message.setReceiver(receiver);
        message.setContent(request.getContent());
        message.setMediaUrl(request.getMediaUrl());
        message.setMediaType(request.getMediaType());

        if (request.getReplyToId() != null) {
            Messages replyTo = messagesRepository.findById(request.getReplyToId())
                    .orElseThrow(() -> new RuntimeException("Reply message not found"));
            message.setReplyTo(replyTo);
        }

        Messages saved = messagesRepository.save(message);
        Notifications notification = new Notifications();
        notification.setUser(receiver);
        notification.setActor(sender);
        notification.setType(NotificationType.MESSAGE);
        notificationsRepository.save(notification);
        
        return mapToMessageResponse(saved);
    }

    @Override
    public List<MessageResponse> getConversation(Authentication authentication, Long userId) {
        String username = authentication.getName();
        User currentUser = userRepository.findByAccount_Username(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        User otherUser = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Messages> messages = messagesRepository.findConversationBetweenUsers(currentUser, otherUser);
        return messages.stream()
                .map(this::mapToMessageResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<ConversationResponse> getConversations(Authentication authentication) {
        String username = authentication.getName();
        User currentUser = userRepository.findByAccount_Username(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<User> receivers = messagesRepository.findReceiversBySender(currentUser);
        List<User> senders = messagesRepository.findSendersByReceiver(currentUser);

        Set<User> partners = new HashSet<>();
        partners.addAll(receivers);
        partners.addAll(senders);

        return partners.stream().map(partner -> {
            ConversationResponse conv = new ConversationResponse();
            conv.setUser(mapToUserResponse(partner));

            List<Messages> messages = messagesRepository.findConversationBetweenUsers(currentUser, partner);
            if (!messages.isEmpty()) {
                Messages lastMsg = messages.get(messages.size() - 1);
                conv.setLastMessage(mapToMessageResponse(lastMsg));
                conv.setLastMessageTime(lastMsg.getCreatedAt());
            }
            long unread = messages.stream()
                    .filter(m -> !m.isRead() && m.getReceiver().equals(currentUser))
                    .count();
            conv.setUnreadCount(unread);

            return conv;
        }).collect(Collectors.toList());
    }


    @Override
    public MessageResponse addReaction(Authentication authentication, MessageReactionRequest request) {
        String username = authentication.getName();
        User user = userRepository.findByAccount_Username(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Messages message = messagesRepository.findById(request.getMessageId())
                .orElseThrow(() -> new RuntimeException("Message not found"));

        // Check if reaction already exists
        messageReactionRepository.findByMessageAndUser(message, user)
                .ifPresent(existing -> {
                    throw new RuntimeException("Reaction already exists");
                });

        MessageReaction reaction = new MessageReaction();
        reaction.setMessage(message);
        reaction.setUser(user);
        reaction.setEmoji(request.getEmoji());
        messageReactionRepository.save(reaction);

        return mapToMessageResponse(message);
    }

    @Override
    public void removeReaction(Authentication authentication, Long messageId) {
        String username = authentication.getName();
        User user = userRepository.findByAccount_Username(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Messages message = messagesRepository.findById(messageId)
                .orElseThrow(() -> new RuntimeException("Message not found"));

        MessageReaction reaction = messageReactionRepository.findByMessageAndUser(message, user)
                .orElseThrow(() -> new RuntimeException("Reaction not found"));

        messageReactionRepository.delete(reaction);
    }

    @Override
    public void markAsRead(Authentication authentication, Long messageId) {
        String username = authentication.getName();
        User user = userRepository.findByAccount_Username(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Messages message = messagesRepository.findById(messageId)
                .orElseThrow(() -> new RuntimeException("Message not found"));

        if (message.getReceiver().getId().equals(user.getId())) {
            message.setRead(true);
            messagesRepository.save(message);
        }
    }

    @Override
    public Long getUnreadCount(Authentication authentication) {
        String username = authentication.getName();
        User user = userRepository.findByAccount_Username(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return messagesRepository.countUnreadMessages(user);
    }

    private MessageResponse mapToMessageResponse(Messages message) {
        MessageResponse response = new MessageResponse();
        response.setId(message.getId());
        response.setSender(mapToUserResponse(message.getSender()));
        response.setReceiver(mapToUserResponse(message.getReceiver()));
        response.setContent(message.getContent());
        response.setMediaUrl(message.getMediaUrl());
        response.setMediaType(message.getMediaType());
        response.setRead(message.isRead());
        response.setCreatedAt(message.getCreatedAt());

        if (message.getReplyTo() != null) {
            response.setReplyTo(mapToMessageResponse(message.getReplyTo()));
        }

        // Load reactions
        List<MessageReaction> reactions = messageReactionRepository.findByMessage(message);
        response.setReactions(reactions.stream()
                .map(this::mapToReactionResponse)
                .collect(Collectors.toList()));

        return response;
    }

    private MessageReactionResponse mapToReactionResponse(MessageReaction reaction) {
        MessageReactionResponse response = new MessageReactionResponse();
        response.setId(reaction.getId());
        response.setUser(mapToUserResponse(reaction.getUser()));
        response.setEmoji(reaction.getEmoji());
        response.setCreatedAt(reaction.getCreatedAt());
        return response;
    }

    private UserResponse mapToUserResponse(User user) {
        UserResponse response = new UserResponse();
        response.setId(user.getId());
        response.setUsername(user.getAccount().getUsername());
        response.setFullName(user.getFullName());
        response.setAvatarUrl(user.getAvatarUrl());
        return response;
    }
}

