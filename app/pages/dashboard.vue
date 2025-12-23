<template>
    <div>
        <h1>Login</h1>
        <p>Login with your Google account</p>
         <GoogleSignInButton
    @success="handleLoginSuccess"
    @error="handleLoginError"
  ></GoogleSignInButton>
  <hr />
  <div v-if="user">
<pre>
    <h2>{{ user }}</h2></pre>
    </div>
    </div>
</template>

<script setup lang="ts">
import { User } from "@element-plus/icons-vue";
import { ref } from "vue";
import {
  GoogleSignInButton,
  type CredentialResponse,
} from "vue3-google-signin";

const user = ref<any>(null);

const handleLoginSuccess = async (response: CredentialResponse) => {
  const { credential } = response;

  if (credential) {
    user.value = await $fetch("/api/google-login", {
      method: "POST",
      body: { token: credential },
    });

    await navigateTo('/home', );
  }
  console.log("User", user.value);
};

const handleLoginError = () => {
  console.error("Login failed");
};
</script>
