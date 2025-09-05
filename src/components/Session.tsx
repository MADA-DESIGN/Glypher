// Session.tsx
import React, { ReactNode } from "react";

interface SessionProps {
  children: ReactNode;
}

const Session: React.FC<SessionProps> = ({ children }) => {
  return (
    <div className="w-screen h-screen flex overflow-hidden">
      {children}
    </div>
  );
};

export default Session;
