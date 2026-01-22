import React, { useState } from "react";
import { Button, Card, Modal } from "./components";

const App = () => {
  const [IsOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    alert("Button Clicked!");
  };

  return (
    <div className="p-6 space-y-12 bg-gray-50 min-h-screen">
      <section>
        <h2 className="text-2xl font-bold mb-4">Buttons</h2>
        <div className="flex flex-wrap gap-4">
          <Button variant="primary" size="sm" onClick={handleClick}>
            Small Primary Button
          </Button>
          <Button variant="secondary" size="md" onClick={handleClick}>
            Secondary Button
          </Button>
          <Button variant="primary" size="lg" onClick={handleClick}>
            Large Primary Button
          </Button>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold mb-4">Cards</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card
            title="Title 1"
            variant="shadow"
            footer={
              <Button variant="secondary" size="md" onClick={handleClick}>
                Click Me
              </Button>
            }
          >
            <p>Name: John Doe</p>
            <p>Email: john@example.com</p>
          </Card>

          <Card
            title="Title 2"
            variant="outlined"
            footer={
              <Button variant="primary" size="md" onClick={handleClick}>
                Click Me
              </Button>
            }
          >
            <p>Name: Jane Doe</p>
            <p>Email: jane@example.com</p>
          </Card>
        </div>
      </section>
      <section>
        <h2 className="text-2xl font-bold mb-4">Modals</h2>
        <Button variant="primary" size="md" onClick={() => setIsOpen(true)}>
          Open Modal
        </Button>

        <Modal
          IsOpen={IsOpen}
          onClose={() => setIsOpen(false)}
          title="My Modal"
        >
          <p>This is the modal content. You can put any JSX here.</p>
          <div className="mt-4 flex justify-end gap-4">
            <Button variant="secondary" onClick={() => setIsOpen(false)}>
              Close
            </Button>
            <Button variant="primary" onClick={() => alert("Action!")}>
              Action
            </Button>
          </div>
        </Modal>
      </section>
    </div>
  );
};

export default App;
