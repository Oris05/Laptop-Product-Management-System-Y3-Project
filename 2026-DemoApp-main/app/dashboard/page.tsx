
import { auth } from "@clerk/nextjs/server";


export default async function DashboardPage() {

  const { userId, isAuthenticated, redirectToSignIn } = await auth();


  if (!isAuthenticated) {

    return redirectToSignIn();

  }
  return (
    <div>
      <h2>Dashboard</h2>
      <p>Logged in as: {userId}</p>
    </div>
  );
}

