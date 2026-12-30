
import React from "react";
import { Bell, Menu, UserRound } from "lucide-react";
import { useAuth } from "../../hooks/auth/useAuth";
import ThemeToggle from "./ThemeToggle";

const Header = ({
  parentTitle = "",
  currTitle = "Create Complaint",
  toggleSidebar,
}) => {
  const { data } = useAuth();
  const userRole = data?.user?.role;

  return (
    <header className="w-full px-2 pt-1">
      <div
        className="
          h-14 lg:h-18
          bg-card text-card-foreground
          rounded-sm border border-border
          flex items-center justify-between
          px-3 lg:px-5
          transition-colors duration-200
        "
      >
        {/* Mobile menu */}
        <button
          onClick={toggleSidebar}
          className="
            md:hidden p-2 rounded-md
            bg-primary text-primary-foreground
            transition hover:opacity-90
          "
        >
          <Menu size={22} />
        </button>

        {/* Current page title */}
        <div className="hidden sm:block md:text-sm">
          <span className="font-medium text-xl text-primary">
            {currTitle}
          </span>
        </div>

        {/* Right section */}
        <div className="flex items-center gap-1">

          {/* Theme toggle */}
          <ThemeToggle />

          {/* Notification */}
          <button
            className="
              relative px-2 py-2.5
              rounded-lg flex items-center justify-center
              cursor-pointer
              text-muted-foreground
              hover:bg-secondary
              transition-all duration-200
            "
          >
            <Bell className="w-3 h-3 lg:w-5 lg:h-5" />

            <span
              className="
                absolute top-1 right-2
                w-2 h-2 rounded-full
                bg-red-700
              "
            />
          </button>

          {/* Divider */}
          <div className="py-1">
            <div className="h-9 w-[1px] bg-border" />
          </div>

          {/* User profile */}
          <div
            className="
              flex items-center gap-2
              px-3 lg:px-4 py-1
              bg-secondary rounded-lg w-fit
              transition-colors duration-200
            "
          >
            <div
              className="
                w-9 h-9 rounded-full
                bg-accent/20
                flex items-center justify-center
              "
            >
              <UserRound size={18} className="text-primary" />
            </div>

            <span className="text-sm lg:text-base font-medium text-foreground">
              {userRole
                ? userRole.charAt(0).toUpperCase() + userRole.slice(1)
                : "User"}
            </span>
          </div>

        </div>
      </div>

      {/* Breadcrumb */}
      <div
        className="
          flex items-center gap-1 lg:gap-2
          text-xs lg:text-sm
          text-muted-foreground ml-1
        "
      >
        <span className="text-lg lg:text-3xl pb-0.5 text-muted-foreground">
          {">"}
        </span>

        {parentTitle &&
          parentTitle.split(">").map((item, index) => (
            <React.Fragment key={index}>
              <span className="font-medium text-muted-foreground">
                {item.trim()}
              </span>

              <span className="text-base lg:text-2xl pb-0.5 text-muted-foreground">
                &gt;
              </span>
            </React.Fragment>
          ))}

        <span className="font-medium text-primary">
          {currTitle}
        </span>
      </div>
    </header>
  );
};

export default Header;
