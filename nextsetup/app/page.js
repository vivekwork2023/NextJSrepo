import Link from "next/link";
import Header from "@/components/header"; // This @ is used because of the configuratins made on jsconfig.json

export default function Home() {
  console.log("hello");
  // Thsi is not logged in the browsers console, rather we can see it on the command prompt here.
  // So the end jsx code will be sent to the client which will be rendered on the screen
  return (
    <main>
      <Header />
      <p>🔥 Let&apos;s get started! 🔥</p>
      <p> <Link href="/about"> About us </Link></p>
    </main>
  );
}

// Link will ensure that we say in the same application

// This is the main file that renders the react file in the NextJS framework

// This is called as a server component

/**
 * Next Js works with React server compoenent
 * components which require a special environment. NextJs provides such an environment
 * 
 * So these components will only be rendered on the server.  NEVER ON THE CLIENT
 *  */ 
