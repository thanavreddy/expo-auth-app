import * as SecureStore from "expo-secure-store";

const CLERK_API_URL = "https://api.clerk.com/v1";
const CLERK_FRONTEND_API =
  process.env.EXPO_PUBLIC_CLERK_FRONTEND_API || "clerk.your-domain.com";

// Storage keys
export const CLERK_SESSION_KEY = "clerk_session_token";
export const CLERK_USER_KEY = "clerk_user_data";

/**
 * Helper to make authenticated requests to Clerk API
 */
async function clerkRequest(endpoint, options = {}) {
  const sessionToken = await SecureStore.getItemAsync(CLERK_SESSION_KEY);

  const headers = {
    "Content-Type": "application/json",
    ...(sessionToken && { Authorization: `Bearer ${sessionToken}` }),
    ...options.headers,
  };

  const response = await fetch(`${CLERK_API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.errors?.[0]?.message || "Request failed");
  }

  return data;
}

/**
 * Helper for Clerk Frontend API requests
 */
async function clerkFrontendRequest(endpoint, options = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  const url = `https://${CLERK_FRONTEND_API}${endpoint}`;

  const response = await fetch(url, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.errors?.[0]?.message || data.message || "Request failed",
    );
  }

  return data;
}

/**
 * Sign up a new user with email and password
 */
export async function signUp(email, password, firstName, lastName) {
  try {
    // Create sign up
    const signUpData = await clerkFrontendRequest("/v1/client/sign_ups", {
      method: "POST",
      body: JSON.stringify({
        email_address: email,
        password,
        first_name: firstName,
        last_name: lastName,
      }),
    });

    // Prepare email verification
    await clerkFrontendRequest(
      `/v1/client/sign_ups/${signUpData.response.id}/prepare_verification`,
      {
        method: "POST",
        body: JSON.stringify({
          strategy: "email_code",
        }),
      },
    );

    return { success: true, signUpId: signUpData.response.id };
  } catch (error) {
    console.error("Sign up error:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Verify email with code
 */
export async function verifyEmail(signUpId, code) {
  try {
    const result = await clerkFrontendRequest(
      `/v1/client/sign_ups/${signUpId}/attempt_verification`,
      {
        method: "POST",
        body: JSON.stringify({
          strategy: "email_code",
          code,
        }),
      },
    );

    if (result.response.status === "complete") {
      const sessionToken = result.client.sessions[0].last_active_token.jwt;
      await SecureStore.setItemAsync(CLERK_SESSION_KEY, sessionToken);

      const userData = result.response;
      await SecureStore.setItemAsync(CLERK_USER_KEY, JSON.stringify(userData));

      return { success: true, user: userData };
    }

    return { success: false, error: "Verification incomplete" };
  } catch (error) {
    console.error("Verify email error:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Sign in with email and password
 */
export async function signIn(email, password) {
  try {
    // Create sign in
    const signInData = await clerkFrontendRequest("/v1/client/sign_ins", {
      method: "POST",
      body: JSON.stringify({
        identifier: email,
      }),
    });

    const signInId = signInData.response.id;

    // Attempt password verification
    const result = await clerkFrontendRequest(
      `/v1/client/sign_ins/${signInId}/attempt_first_factor`,
      {
        method: "POST",
        body: JSON.stringify({
          strategy: "password",
          password,
        }),
      },
    );

    if (result.response.status === "complete") {
      const sessionToken = result.client.sessions[0].last_active_token.jwt;
      await SecureStore.setItemAsync(CLERK_SESSION_KEY, sessionToken);

      const userData = result.response.user;
      await SecureStore.setItemAsync(CLERK_USER_KEY, JSON.stringify(userData));

      return { success: true, user: userData };
    }

    return { success: false, error: "Sign in incomplete" };
  } catch (error) {
    console.error("Sign in error:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Get current user data
 */
export async function getCurrentUser() {
  try {
    const sessionToken = await SecureStore.getItemAsync(CLERK_SESSION_KEY);
    if (!sessionToken) {
      return null;
    }

    // Try to get cached user data first
    const cachedUser = await SecureStore.getItemAsync(CLERK_USER_KEY);
    if (cachedUser) {
      return JSON.parse(cachedUser);
    }

    return null;
  } catch (error) {
    console.error("Get current user error:", error);
    return null;
  }
}

/**
 * Sign out current user
 */
export async function signOut() {
  try {
    await SecureStore.deleteItemAsync(CLERK_SESSION_KEY);
    await SecureStore.deleteItemAsync(CLERK_USER_KEY);
    return { success: true };
  } catch (error) {
    console.error("Sign out error:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Check if user is authenticated
 */
export async function isAuthenticated() {
  const sessionToken = await SecureStore.getItemAsync(CLERK_SESSION_KEY);
  return !!sessionToken;
}
