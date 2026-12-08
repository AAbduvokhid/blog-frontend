<script setup>
import {ref, onMounted} from "vue";

const posts = ref([]);
const loading = ref(true);
const error = ref(null);

onMounted(async () => {
  try {
    const response = await fetch('http://127.0.0.1:8000/api/posts', {
      headers: {Accept: 'application/json'},
    });
    if (!response.ok) {
      throw new Error(`Server answered with status ${response.status}`) ;
    }

    posts.value = (await response.json()).data;

  } catch (e) {
    console.log(e)
    error.value = 'Could not load the posts. Is Laravel running?';
  } finally {
    loading.value = false
  }

})
</script>

<template>
  <h1>Posts</h1>
  <p v-if="loading">Loading...</p>
  <p v-if="error">{{ error }}</p>
  <p v-else-if="posts.length === 0">No posts yet.</p>
  <div v-else>
    <article v-for="post in  posts" :key="post.id">
      <h2>{{ post.title }}</h2> <!-- the post title -->
      <p>By {{ post.author ?? 'Unknown author' }} · {{ post.total_comments }} comments</p>
    </article>
  </div>
</template>
