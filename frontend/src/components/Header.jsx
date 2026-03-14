import React from "react";

const Header = () => {
  return (
    <div className="space-y-2 text-center">
      <h1 className="text-4xl font-bold text-transparent bg-primary bg-clip-text">
        To-Do-List
      </h1>

      <p className="text-muted-foreground">Manage your tasks efficiently</p>
    </div>
  );
};

export default Header;
