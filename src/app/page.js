import ChatInput from "@/components/ChatInput";

export default function Home() {
  return (
    <main className="main-container">
      <div className="welcome">
        <h1>Voice to Text</h1>
        <p>Speak naturally. Your words become text.</p>
      </div>

      <ChatInput />
    </main>
  );
}