// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Posts {
    struct Post {
        uint256 id;
        string content;
        address author;
        uint256 timestamp;
        uint256 likes;
        mapping(address => bool) likedBy;
    }

    struct PostView {
        uint256 id;
        string content;
        address author;
        uint256 timestamp;
        uint256 likes;
        bool likedByUser;
    }

    mapping(uint256 => Post) public posts;
    uint256 public postCount;

    event PostCreated(uint256 id, string content, address author, uint256 timestamp);
    event PostDeleted(uint256 id);
    event PostLiked(uint256 id, address user);
    event PostUnliked(uint256 id, address user);

    function createPost(string memory _content) public {
        Post storage newPost = posts[postCount];
        newPost.id = postCount;
        newPost.content = _content;
        newPost.author = msg.sender;
        newPost.timestamp = block.timestamp;
        newPost.likes = 0;

        emit PostCreated(postCount, _content, msg.sender, block.timestamp);
        postCount++;
    }

    function deletePost(uint256 _id) public {
        require(_id < postCount, "Post does not exist");
        require(posts[_id].author == msg.sender, "Only author can delete");

        delete posts[_id];
        emit PostDeleted(_id);
    }

    function likePost(uint256 _id) public {
        require(_id < postCount, "Post does not exist");
        require(posts[_id].author != address(0), "Post deleted");
        require(!posts[_id].likedBy[msg.sender], "Already liked");

        posts[_id].likedBy[msg.sender] = true;
        posts[_id].likes++;

        emit PostLiked(_id, msg.sender);
    }

    function unlikePost(uint256 _id) public {
        require(_id < postCount, "Post does not exist");
        require(posts[_id].author != address(0), "Post deleted");
        require(posts[_id].likedBy[msg.sender], "Not liked yet");

        posts[_id].likedBy[msg.sender] = false;
        posts[_id].likes--;

        emit PostUnliked(_id, msg.sender);
    }

    function getAllPosts(address _user) public view returns (PostView[] memory) {
        uint256 validCount = 0;
        for (uint256 i = 0; i < postCount; i++) {
            if (posts[i].author != address(0)) {
                validCount++;
            }
        }

        PostView[] memory result = new PostView[](validCount);
        uint256 index = 0;

        for (uint256 i = 0; i < postCount; i++) {
            if (posts[i].author != address(0)) {
                result[index] = PostView({
                    id: posts[i].id,
                    content: posts[i].content,
                    author: posts[i].author,
                    timestamp: posts[i].timestamp,
                    likes: posts[i].likes,
                    likedByUser: posts[i].likedBy[_user]
                });
                index++;
            }
        }

        return result;
    }

    function getPostsByAuthor(address _author, address _user) public view returns (PostView[] memory) {
        uint256 validCount = 0;
        for (uint256 i = 0; i < postCount; i++) {
            if (posts[i].author == _author) {
                validCount++;
            }
        }

        PostView[] memory result = new PostView[](validCount);
        uint256 index = 0;

        for (uint256 i = 0; i < postCount; i++) {
            if (posts[i].author == _author) {
                result[index] = PostView({
                    id: posts[i].id,
                    content: posts[i].content,
                    author: posts[i].author,
                    timestamp: posts[i].timestamp,
                    likes: posts[i].likes,
                    likedByUser: posts[i].likedBy[_user]
                });
                index++;
            }
        }

        return result;
    }

    function hasLiked(uint256 _id, address _user) public view returns (bool) {
        require(_id < postCount, "Post does not exist");
        return posts[_id].likedBy[_user];
    }
}
