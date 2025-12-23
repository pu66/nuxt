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
    <h2>Welcome, {{ user }}</h2>
    </div>
    </div>
</template>

<script setup lang="ts"> 
    
import {
  GoogleSignInButton,
  type CredentialResponse,
} from "vue3-google-signin";

let user = null;
// handle success event
const handleLoginSuccess = async (response: CredentialResponse) => {
  const { credential } = response;

  let user;
  if (credential) {
    user = await $fetch("/api/google-login", {
      method: "POST",
      body: { token: credential },
    });
  }
  
  console.log("User", user);
};
// handle an error event
const handleLoginError = () => {
  console.error("Login failed");
};
</script>