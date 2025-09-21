export default function Home() {
  console.log("hello");
  // Thsi is not logged in the browsers console, rather we can see it on the command prompt here.
  // So the end jsx code will be sent to the client which will be rendered on the screen
  return (
    <main>
      <img src="/logo.png" alt="A server surrounded by magic sparkles." />
      <h1>Welcome to this NextJS Course!</h1>
      <p>🔥 Let&apos;s get started! 🔥</p>
      <p> <a href="/about"> About us </a></p>
      {/* even  though this is adding a navigation page, it will reload the page, unlike in react where we use components */}
    </main>
  );
}

// This is the main file that renders the react file in the NextJS framework

// This is called as a server component

/**
 * Next Js works with React server compoenent
 * components which require a special environment. NextJs provides such an environment
 * 
 * So these components will only be rendered on the server.  NEVER ON THE CLIENT
 *  */ 
