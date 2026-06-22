import { useState } from "react";
import Button from "./Button";
import type { Friend } from "../types/friend";

type Props = {
  onAddFriend: (friend: Friend) => void;
};

const inputClass =
  "flex-1 rounded-xl border border-stone-200 bg-white/80 px-3 py-2 text-sm text-stone-700 placeholder-stone-400 outline-none focus:border-[#d89b73] focus:ring-2 focus:ring-orange-100";

const AddFriendForm = ({ onAddFriend }: Props) => {
  const [name, setName] = useState("");
  const [image, setImage] = useState("https://i.pravatar.cc/120");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !image.trim()) return;

    const id = Date.now();
    onAddFriend({
      id,
      name: name.trim(),
      image: `${image}?u=${id}`,
      balance: 0,
    });

    setName("");
    setImage("https://i.pravatar.cc/120");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 rounded-2xl border border-orange-100 bg-orange-50/40 p-5"
    >
      <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-600 sm:flex-row sm:items-center sm:gap-3">
        <span className="sm:w-28">👫 Friend name</span>
        <input
          type="text"
          className={inputClass}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>

      <label className="flex flex-col gap-1.5 text-sm font-medium text-stone-600 sm:flex-row sm:items-center sm:gap-3">
        <span className="sm:w-28">🌄 Image URL</span>
        <input
          type="text"
          className={inputClass}
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
      </label>

      <div className="self-end">
        <Button type="submit">Add</Button>
      </div>
    </form>
  );
};

export default AddFriendForm;
