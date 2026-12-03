// @ts-nocheck
import express from "express";
import * as database from "../controller/postController";
const router = express.Router();
import { ensureAuthenticated } from "../middleware/checkAuth";

router.get("/", async (req, res) => {
  const posts = await database.getPosts(20);
  const user = await req.user;
  res.render("posts", { posts, user });
});

router.get("/create", ensureAuthenticated, (req, res) => {
  res.render("createPosts");
});

router.post("/create", ensureAuthenticated, async (req, res) => {
  // ⭐ TODO
  const { title, link, description, subgroup } = req.body;
  const user = await req.user;

  if (!title || !subgroup || (!link && !description)) {
    return res.render("createPosts", {
      error: "Please enter a title, a sub, and a link or a description.",
    });
  }

  const post = await database.createPost(title, link, user.id, description, subgroup);
  res.redirect(`/posts/show/${post.id}`);
});

router.get("/show/:postid", async (req, res) => {
  // ⭐ TODO
  const post = await database.getPost(req.params.postid);
  if (!post) {
    return res.status(404).send("Post not found");
  }
  const user = await req.user;
  res.render("individualPost", { post, user });
});

router.get("/edit/:postid", ensureAuthenticated, async (req, res) => {
  // ⭐ TODO
  const post = await database.getPost(req.params.postid);
  const user = await req.user;
  if (!post || post.creator.id !== user.id) {
    return res.redirect("/posts");
  }
  res.render("editPost", { post });
});

router.post("/edit/:postid", ensureAuthenticated, async (req, res) => {
  // ⭐ TODO
  const post = await database.getPost(req.params.postid);
  const user = await req.user;
  if (!post || post.creator.id !== user.id) {
    return res.redirect("/posts");
  }
  const { title, link, description } = req.body;
  if (!title || (!link && !description)) {
    return res.redirect(`/posts/edit/${post.id}`);
  }
  await database.editPost(post.id, { title, link, description });
  res.redirect(`/posts/show/${post.id}`);
});

router.get("/deleteconfirm/:postid", ensureAuthenticated, async (req, res) => {
  // ⭐ TODO
  const post = await database.getPost(req.params.postid);
  const user = await req.user;
  if (!post || post.creator.id !== user.id) {
    return res.redirect("/posts");
  }
  res.render("deleteConfirm", { post });
});

router.post("/delete/:postid", ensureAuthenticated, async (req, res) => {
  // ⭐ TODO
  const post = await database.getPost(req.params.postid);
  const user = await req.user;
  if (!post || post.creator.id !== user.id) {
    return res.redirect("/posts");
  }
  if (req.body.action !== "delete") {
    return res.redirect(`/posts/show/${post.id}`);
  }
  await database.deletePost(post.id);
  res.redirect(`/subs/show/${post.subgroup}`);
});

router.post(
  "/comment-create/:postid",
  ensureAuthenticated,
  async (req, res) => {
    // ⭐ TODO
    const postid = req.params.postid;
    const post = await database.getPost(postid);
    const user = await req.user;
    if (post && req.body.description) {
      await database.addComment(postid, user.id, req.body.description);
    }
    res.redirect(`/posts/show/${postid}`);
  }
);

router.post("/vote/:postid", ensureAuthenticated, async (req, res) => {
  const postid = req.params.postid;
  const post = await database.getPost(postid);
  const user = await req.user;
  const value = Number(req.body.setvoteto);
  if (post && [1, -1, 0].includes(value)) {
    await database.setVote(postid, user.id, value);
  }
  res.redirect(`/posts/show/${postid}`);
});

export default router;
