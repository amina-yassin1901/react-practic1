import MenuItem from "../menuItem";

function Menu({ menuItems }) {
  return (
    <div>
      {menuItems.map((menuItem) => {
        return (
          <MenuItem
            key={menuItem.id}
            name={menuItem.name}
            description={menuItem.description}
            price={menuItem.price}
          />
        );
      })}
    </div>
  );
}
export default Menu;
