import { notFound } from "next/navigation";

interface ProfileNicknameProps {
  params: Promise<{ nickname: string }>;
}

async function ProfileNickname({ params }: ProfileNicknameProps) {
  const { nickname } = await params;
  if (nickname === "kkk") {
    return notFound();
  }

  return (
    <div>
      <h1> Hello, {nickname}</h1>
    </div>
  );
}

export default ProfileNickname;
