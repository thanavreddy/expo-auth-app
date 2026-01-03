import { Redirect } from "expo-router";
import { useClerkAuth } from "@/utils/clerk/store";

export default function Index() {
  const isSignedIn = useClerkAuth((state) => state.isSignedIn);

  if (isSignedIn) {
    return <Redirect href="/(app)/home" />;
  }

  return <Redirect href="/(auth)/welcome" />;
}
