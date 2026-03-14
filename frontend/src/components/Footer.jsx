import React from "react";

const Footer = ({ activeTasksCount = 0, completedTasksCount = 0 }) => {
  return (
    <>
      {activeTasksCount + completedTasksCount > 0 && (
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            {completedTasksCount > 0 && (
              <>
                Fantastic! You have completed {completedTasksCount} tasks.
                {activeTasksCount > 0 &&
                  `, just ${activeTasksCount} more tasks. Keep going!`}
              </>
            )}

            {completedTasksCount === 0 && activeTasksCount > 0 && (
              <>
                Let's get started! You have {activeTasksCount} tasks to
                complete.
              </>
            )}
          </p>
        </div>
      )}
    </>
  );
};

export default Footer;
