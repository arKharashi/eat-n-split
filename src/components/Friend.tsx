import type { Friend as FriendModel } from "../types/friend";
import Button from "./Button";

type Props = {
  friend: FriendModel;
  onSelection: (friend: FriendModel) => void;
  selectedFriend: FriendModel | null;
};

const Friend = ({ friend, onSelection, selectedFriend }: Props) => {
  const isSelected = selectedFriend?.id === friend.id;
  const amount = Math.abs(friend.balance);

  return (
    <li
      className={`flex items-center gap-4 rounded-2xl border p-4 transition-colors ${
        isSelected
          ? "border-[#e3b896] bg-[#f6e6d6]"
          : "border-stone-100 bg-[#fdfaf4] hover:bg-orange-50/60"
      }`}
    >
      <img
        src={friend.image}
        alt={friend.name}
        className="h-14 w-14 rounded-full object-cover"
      />

      <div className="min-w-0 flex-1">
        <h3 className="truncate font-semibold text-stone-700">{friend.name}</h3>

        {friend.balance < 0 && (
          <p className="text-sm text-rose-400">
            You owe {friend.name} ${amount}
          </p>
        )}
        {friend.balance > 0 && (
          <p className="text-sm text-emerald-500">
            {friend.name} owes you ${amount}
          </p>
        )}
        {friend.balance === 0 && (
          <p className="text-sm text-stone-400">You and {friend.name} are even</p>
        )}
      </div>

      <Button
        variant={isSelected ? "secondary" : "primary"}
        onClick={() => onSelection(friend)}
      >
        {isSelected ? "Close" : "Select"}
      </Button>
    </li>
  );
};

export default Friend;
