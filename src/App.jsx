import React from "react";
import UserCard from "./components/UserCard";

function App() {
  const users = [
    {
      id: 1,
      name: "Aziza Karimova",
      role: "Frontend Developer",
      avatar: "https://i.pravatar.cc/150?img=47",
      bio: "React va UI dizayn bilan ishlayman. Toza kod yozishni yoqtiraman.",
      isOnline: true,
    },
    {
      id: 2,
      name: "Jasur Aliyev",
      role: "Backend Engineer",
      avatar: "https://i.pravatar.cc/150?img=1",
      bio: "API arxitekturasi va ma'lumotlar bazalarini optimallashtirish bo'yicha mutaxassis.",
      isOnline: false,
    },
       {
      id: 3,
      name: "Azizbek Odiljonov",
      role: "Frontend Developer",
      avatar: "https://i.pravatar.cc/150?img=4",
      bio: "React va UI dizayn bilan ishlayman. Toza kod yozishni yoqtiraman.",
      isOnline: true,
    },
       {
      id: 4,
      name: "Aziza Karimova",
      role: "Frontend Developer",
      avatar: "https://i.pravatar.cc/150?img=",
      bio: "React va UI dizayn bilan ishlayman. Toza kod yozishni yoqtiraman.",
      isOnline: true,
    },
  ];

  return (
    <div style={{ display: "flex", gap: "20px", padding: "40px", flexWrap: "wrap" }}>
      {users.map((user) => (
        <UserCard
          key={user.id}
          name={user.name}
          role={user.role}
          avatar={user.avatar}
          bio={user.bio}
          isOnline={user.isOnline}
        />
      ))}
    </div>
  );
}

export default App;