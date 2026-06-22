import { useState } from "react";
import FriendsList from "./components/FriendsList";
import AddFriendForm from "./components/AddFriendForm";
import SplitBillForm from "./components/SplitBillForm";
import Button from "./components/Button";
import { initialFriends } from "./data/initialFriends";
import type { Friend } from "./types/friend";

const App = () => {
  const [friends, setFriends] = useState<Friend[]>(initialFriends);
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [selectedFriend, setSelectedFriend] = useState<Friend | null>(null);

  const handleToggleAddFriend = () => {
    setShowAddFriend((show) => !show);
    setSelectedFriend(null);
  };

  const handleAddFriend = (friend: Friend) => {
    setFriends((friends) => [...friends, friend]);
    setShowAddFriend(false);
  };

  const handleSelection = (friend: Friend) => {
    setSelectedFriend((current) =>
      current?.id === friend.id ? null : friend
    );
    setShowAddFriend(false);
  };

  const handleSplitBill = (value: number) => {
    setFriends((friends) =>
      friends.map((friend) =>
        friend.id === selectedFriend?.id
          ? { ...friend, balance: friend.balance + value }
          : friend
      )
    );
    setSelectedFriend(null);
  };

  return (
    <main className="min-h-screen bg-linear-to-br from-[#f4ddc7] via-[#f1d3bb] to-[#ecc6a8] px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 text-center sm:mb-10">
          <h1 className="text-2xl font-bold text-stone-700 sm:text-3xl">🍕 Eat &apos;n Split</h1>
          <p className="mt-2 text-sm text-stone-500">
            Track shared meals and settle up with friends.
          </p>
        </header>

        <div className="grid items-start gap-6 md:grid-cols-2 md:gap-8">
          <section className="flex flex-col gap-4 rounded-3xl bg-[#fdf9f1]/80 p-4 shadow-sm ring-1 ring-stone-200/70 sm:p-6">
            <FriendsList
              friends={friends}
              onSelection={handleSelection}
              selectedFriend={selectedFriend}
            />

            {showAddFriend && <AddFriendForm onAddFriend={handleAddFriend} />}

            <div className="self-end">
              <Button
                variant={showAddFriend ? "secondary" : "primary"}
                onClick={handleToggleAddFriend}
              >
                {showAddFriend ? "Close" : "Add friend"}
              </Button>
            </div>
          </section>

          <section>
            {selectedFriend ? (
              <SplitBillForm
                key={selectedFriend.id}
                selectedFriend={selectedFriend}
                onSplitBill={handleSplitBill}
              />
            ) : (
              <div className="flex h-full min-h-40 items-center justify-center rounded-3xl border border-dashed border-stone-300 p-8 text-center text-sm text-stone-400">
                Select a friend to split a bill.
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
};

export default App;
