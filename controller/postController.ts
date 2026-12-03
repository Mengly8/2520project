// @ts-nocheck
import * as db from "../fake-db";

// Make calls to your db from this file!
async function getPosts(n = 5, sub?: string) {
  return db.getPosts(n, sub).map((post) => db.decoratePost(post));
}

async function getPost(id) {
  const exists = db.getPosts(Infinity).some((post) => post.id === Number(id));
  return exists ? db.getPost(Number(id)) : null;
}

async function createPost(title, link, creator, description, subgroup) {
  return db.addPost(title, link, creator, description, subgroup);
}

async function editPost(id, changes) {
  return db.editPost(Number(id), changes);
}

async function deletePost(id) {
  return db.deletePost(Number(id));
}

async function getSubs() {
  return db.getSubs().sort();
}

async function addComment(postId, creator, description) {
  return db.addComment(postId, creator, description);
}

async function setVote(postId, userId, value) {
  return db.setVote(Number(postId), Number(userId), Number(value));
}

export {
  getPosts,
  getPost,
  createPost,
  editPost,
  deletePost,
  getSubs,
  addComment,
  setVote,
};
