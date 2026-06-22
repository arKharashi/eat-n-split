export type Friend = {
  id: number;
  name: string;
  image: string;
  /**
   * Net balance with this friend.
   *  > 0  → the friend owes you
   *  < 0  → you owe the friend
   *  = 0  → you're even
   */
  balance: number;
};
