import { OAuth2Client } from "google-auth-library";

export default defineEventHandler(async (event) => {
  console.log("API endpoint called!");

  try {
    const config = useRuntimeConfig();
    const googleClientId = config.googleClientId;

    if (!googleClientId) {
      throw createError({
        statusCode: 500,
        message: "Google Client ID is not configured",
      });
    }

    const body = await readBody(event);
    const { token } = body;

    if (!token) {
      throw createError({
        statusCode: 400,
        message: "Token is required",
      });
    }

    // Verify token with Google
    const client = new OAuth2Client(googleClientId);
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: googleClientId,
    });

    const payload = ticket.getPayload();

    if (!payload) {
      throw createError({
        statusCode: 401,
        message: "Invalid token",
      });
    }

    // Return user info
    return {
      success: true,
      user: {
        id: payload.sub,
        email: payload.email,
        name: payload.name,
        picture: payload.picture,
        email_verified: payload.email_verified,
      },
    };
  } catch (error: any) {
    console.error("Login error:", error);

    throw createError({
      statusCode: error.statusCode || 500,
      message: error.message || "Authentication failed",
    });
  }
});
