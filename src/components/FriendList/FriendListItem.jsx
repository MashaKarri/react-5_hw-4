import PropTypes from "prop-types";

export const FriendListItem = ({ avatar, name, isOnline }) => {
  return (
    <li className="friend-item">
      <span className={`friend-status ${isOnline ? "online" : "offline"}`}></span>
      <img className="friend-avatar" src={avatar} alt={name} width="48" />
      <span className="friend-name">{name}</span>
    </li>
  );
};

FriendListItem.propTypes = {
  avatar: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  isOnline: PropTypes.bool.isRequired,
};
