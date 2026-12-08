<script setup>
import {useRoute} from 'vue-router'
import {ref, onMounted} from 'vue'

const post = ref(null);
const loading = ref(true);
const error = ref('');
const route = useRoute();
const token = localStorage.getItem('token');
const isLoggedIn = token !== null;
const newCommentText = ref('');
const commentError = ref('');

async function addComment() {
  commentError.value = "";
  try {
    const response = await fetch(`http://127.0.0.1:8000/api/posts/${route.params.id}/comments`, {
      method: 'POST',
      headers: {
        "Content-Type": "application/json",
        Accept: 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({body: newCommentText.value})
    })

    const json = await response.json();

    if (response.ok) {
      post.value.comments.push(json.data);
      post.value.total_comments++;
      newCommentText.value = '';
      return;
    }
    if (response.status === 401) {
      commentError.value = 'Please log in again.';
      return;
    }
    commentError.value = json.message ?? 'Could not save the comment.';

  } catch (e) {
    console.error(e)
    commentError.value = 'Could not reach the server. Is Laravel running?';
  }

}


onMounted(async () => {
  try {
    const response = await fetch(`http://127.0.0.1:8000/api/posts/${route.params.id}`,
        {headers: {Accept: 'application/json'}});

    if (response.status === 404) {
      error.value = 'Post not found';
      return;
    }

    if (!response.ok) {
      throw new Error(`Server answered with status ${response.status}`);
    }

    post.value = (await response.json()).data;
  } catch (err) {
    console.error(err);
    error.value = 'Could not load the post. Is Laravel running?';
  } finally {
    loading.value = false
  }

})


</script>
<template>
  <RouterLink to="/">← Back to posts</RouterLink>
  <p v-if="loading">Loading...</p>
  <p v-else-if="error">{{ error }}</p>

  <article v-else-if="post">
    <h1>{{ post.title }}</h1>
    <p>By {{ post.author ?? 'Unknown author ' }} · {{ post.total_comments }} comments </p>
    <p>{{ post.body }}</p>

    <h3>Comments</h3>
    <p v-if="post.comments?.length===0">No comments yet</p>
    <ul v-else>
      <li v-for="comment in post.comments" :key="comment.id">{{ comment.body }}</li>
    </ul>
    <form v-if="isLoggedIn" @submit.prevent="addComment">
      <textarea v-model="newCommentText"></textarea>
      <button type="submit">Send</button>
      <p v-if="commentError">{{ commentError }}</p>
    </form>
    <p v-else>Login to write a comment</p>
  </article>
</template>