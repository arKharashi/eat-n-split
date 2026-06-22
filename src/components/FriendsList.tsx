import Friend from "./Friend";
import type { Friend as FriendModel } from "../types/friend";

type Props = {
  friends: FriendModel[];
  onSelection: (friend: FriendModel) => void;
  selectedFriend: FriendModel | null;
};

const FriendsList = ({ friends, onSelection, selectedFriend }: Props) => {
  if (friends.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-stone-400">
        No friends yet — add one to start splitting bills.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {friends.map((friend) => (
        <Friend
          key={friend.id}
          friend={friend}
          onSelection={onSelection}
          selectedFriend={selectedFriend}
        />
      ))}
    </ul>
  );
};

export default FriendsList;
