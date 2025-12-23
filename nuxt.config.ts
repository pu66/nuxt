export default defineNuxtConfig({
  compatibilityDate: "2024-04-03",
  devtools: { enabled: true },
  css: ["@/assets/resources/css/style.css"],

  modules: ["nuxt-vue3-google-signin"],

  googleSignIn: {
    clientId: process.env.GOOGLE_CLIENT_ID,
  },

  runtimeConfig: {
    googleClientId: process.env.GOOGLE_CLIENT_ID,

    public: {
      googleClientId: process.env.GOOGLE_CLIENT_ID,
    },
  },

  future: {
    compatibilityVersion: 4,
  },

  srcDir: "app/",
  serverDir: "app/server/",
});
