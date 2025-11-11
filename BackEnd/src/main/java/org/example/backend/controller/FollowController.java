package org.example.backend.controller;

import org.example.backend.model.dto.response.FollowResponse;
import org.example.backend.model.entity.Follows;
import org.example.backend.model.enums.StatusFollow;
import org.example.backend.service.FollowService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/follow")
public class FollowController {

    @Autowired
    private FollowService followService;

    @PostMapping("/{followingId}")
    public ResponseEntity<Follows> followUser(@PathVariable Long followingId) {
        return new ResponseEntity<>(followService.createFollow(followingId), HttpStatus.CREATED);
    }

    @PostMapping("/accept/{followId}")
    public ResponseEntity<String> acceptFollow(@PathVariable  Long followId) {
        return new ResponseEntity<>(followService.acceptFollow(followId), HttpStatus.OK);
    }

    @PostMapping("/reject/{followId}")
    public ResponseEntity<String> rejectFollow(@PathVariable  Long followId) {
        return new ResponseEntity<>(followService.rejectFollow(followId), HttpStatus.OK);
    }

    @GetMapping("/followers")
    public ResponseEntity<List<FollowResponse>> getAllFollowers(@RequestParam Long followId) {
        return ResponseEntity.ok(followService.getAllFollows(followId));
    }

    @GetMapping("/followings")
    public ResponseEntity<List<FollowResponse>> getAllFollowings(@RequestParam Long followId) {
        return ResponseEntity.ok(followService.getAllFollowings(followId));
    }

    @GetMapping("/pending")
    public ResponseEntity<List<FollowResponse>> getPendingFollows(@RequestParam Long followId) {
        return ResponseEntity.ok(followService.GetFollowPending(followId));
    }


    @DeleteMapping("/delete/{followId}")
    public ResponseEntity<String> deleteFollow(@PathVariable Long followId) {
        followService.deleteFollow(followId);
        return new ResponseEntity<>("Hủy follow thành công", HttpStatus.OK);
    }

    @GetMapping("chekFollow")
    public ResponseEntity<StatusFollow> getChekFollow(@RequestParam Long followingId) {
        return new ResponseEntity<>(followService.checkFollow(followingId), HttpStatus.OK);
    }

    @GetMapping("/countFollower")
    public ResponseEntity<Integer> getCountFollower() {
        return new ResponseEntity<>(followService.countFollowers(), HttpStatus.OK);
    }

    @GetMapping("/countFollowing")
    public ResponseEntity<Integer> getCountFollowing() {
        return new ResponseEntity<>(followService.countFollowings(), HttpStatus.OK);
    }

    @GetMapping("/countFollower/{userId}")
    public ResponseEntity<Integer> getCountFollowerByUserId(@PathVariable Long userId) {
        return new ResponseEntity<>(followService.countFollowersByUserId(userId), HttpStatus.OK);
    }

    @GetMapping("/countFollowing/{userId}")
    public ResponseEntity<Integer> getCountFollowingByUserId(@PathVariable Long userId) {
        return new ResponseEntity<>(followService.countFollowingsByUserId(userId), HttpStatus.OK);
    }
}
