import { useState } from "react";
import "./index.css";

const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];

export default function App() {
  const friends = initialFriends;
  const [friendInfo, setFriendInfo] = useState(friends);
  function handleSetFriendInfo(friend) {
    setFriendInfo((friends) => [...friends, ...friend]);
  }

  // 设置何时显示添加好友页面
  const [showAddFriend, setShowAddFriend] = useState(false);
  function handleSetShowAddFriend() {
    setShowAddFriend(!showAddFriend);
  }

  // 设置选择好友
  const [selectedFriend, setSelectFriend] = useState(null);
  function handleSelection(friend) {
    // setSelectFriend(friend);
    setSelectFriend((cur) => (cur?.id === friend.id ? null : friend));
  }

  function handleSplitBill(value) {
    console.log(value);
    setFriendInfo((friends) =>
      friends.map((friend) =>
        friend.id === selectedFriend.id
          ? { ...friend, balance: friend.balance + value }
          : friend
      )
    );

    setSelectFriend(null);
  }

  return (
    <>
      <div className="app">
        <div className="sidebar">
          {/* 好友列表 */}
          <FriendsList
            friends={friendInfo}
            selectedFriend={selectedFriend}
            onSelection={handleSelection}
          />

          {/* 添加好友 */}
          {showAddFriend && (
            <FormAddFriend onFriendInfo={handleSetFriendInfo} />
          )}

          {/* 点击按钮显示添加好友 */}
          <Button onShowAddFriend={handleSetShowAddFriend}>
            {showAddFriend ? "Close" : "Add Friend"}
          </Button>
        </div>

        {/* 分享账单 */}
        {selectedFriend && (
          <FormSplitBill
            selectedFriend={selectedFriend}
            onSplitBill={handleSplitBill}
          />
        )}
      </div>
    </>
  );
}

function Button({ children, onShowAddFriend }) {
  return (
    <button className="button" onClick={onShowAddFriend}>
      {children}
    </button>
  );
}

function FriendsList({ friends, selectedFriend, onSelection }) {
  return (
    <>
      <div className="sidebar">
        <ul>
          {friends.map((friend) => {
            return (
              <Friend
                key={friend.id}
                friend={friend}
                selectedFriend={selectedFriend}
                onSelection={onSelection}
              />
            );
          })}
        </ul>
      </div>
    </>
  );
}

function Friend({ friend, selectedFriend, onSelection }) {
  const isSelected = selectedFriend?.id === friend.id;
  return (
    <div className="sidebar">
      <li className={isSelected ? "selected" : ""}>
        <img src={friend.image} alt={friend.name} />
        <h3>{friend.name}</h3>

        {friend.balance > 0 && (
          <p className="green">
            {friend.name} owes you {friend.balance}$
          </p>
        )}
        {friend.balance < 0 && (
          <p className="red">
            You own {friend.name} {Math.abs(friend.balance)}$
          </p>
        )}
        {friend.balance === 0 && <p>You and {friend.name} are even</p>}

        <button className="button" onClick={() => onSelection(friend)}>
          {isSelected ? "Close" : "Select"}
        </button>
      </li>
    </div>
  );
}

function FormAddFriend({ onFriendInfo }) {
  const [name, setName] = useState("");
  function handleSetName(value) {
    setName(value);
  }

  const [imageSrc, setImageSrc] = useState("https://i.pravatar.cc/48?u=");
  function handleSetImageSrc(value) {
    setImageSrc(value);
  }

  const id = crypto.randomUUID();

  function handleSubmit(e) {
    e.preventDefault();

    //传入管理朋友数组的状态，将新朋友添加进去
    const newFriend = [
      {
        id,
        name: name,
        image: `${imageSrc}${id}`,
        balance: 0,
      },
    ];

    name && onFriendInfo(newFriend);

    setName("");
    setImageSrc("https://i.pravatar.cc/48?u=");
  }

  return (
    <form className="form-add-friend" onSubmit={handleSubmit}>
      <label>🙋🏻‍♀️Friend name</label>
      <input
        type="text"
        value={name}
        onChange={(e) => handleSetName(e.target.value)}
      />
      <label>🏞️image URL</label>
      <input
        type="text"
        value={imageSrc}
        onChange={(e) => handleSetImageSrc(e.target.value)}
      />
      <Button>Add</Button>
    </form>
  );
}

function FormSplitBill({ selectedFriend, onSplitBill }) {
  const [bill, setBill] = useState("");
  function handleSetBill(value) {
    setBill(value);
  }

  const [myBill, setMyBill] = useState("");
  function handleMyBill(value) {
    setMyBill(value);
  }

  const friendBill = bill ? bill - myBill : "";

  const [whoPay, setWhoPay] = useState("You");
  function handleWhoPay(value) {
    setWhoPay(value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!bill || !myBill) return;

    onSplitBill(whoPay === "You" ? friendBill : -myBill);
  }

  return (
    <form className="form-split-bill" onSubmit={handleSubmit}>
      <h2>SPLIT BILL WITH {selectedFriend.name}</h2>
      <label>💰Bill value</label>
      <input
        type="text"
        value={bill}
        onChange={(e) => handleSetBill(Number(e.target.value))}
      />

      <label>👩🏻‍🦱Your expense</label>
      <input
        type="text"
        value={myBill}
        onChange={(e) =>
          handleMyBill(
            Number(e.target.value) > bill ? myBill : Number(e.target.value)
          )
        }
      />

      <label>🙎🏻‍♀️{selectedFriend.name}'s expense</label>
      <input type="text" value={friendBill} disabled />

      <label>💴Who is paying the bill?</label>
      <select value={whoPay} onChange={(e) => handleWhoPay(e.target.value)}>
        <option value={"You"}>You</option>
        <option value={selectedFriend.name}>{selectedFriend.name}</option>
      </select>
      <button className="button">Split Bill</button>
    </form>
  );
}
