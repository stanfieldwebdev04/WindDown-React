import './braindump.css';
import { useState } from 'react';

export default function BrainDumpInput() {
  const [content, setContent] = useState('');

  const [isOpen, setIsOpen] = useState(true);
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    if(onSubmit) {
      onSubmit(text);
    }
    setText('');
  
    }

  return (
      
      <section className={`brain-dump-input ${isOpen ? 'open' : 'closed'}`} id="brain-dump-input">
        <button type="button" className="brain-dump-toggle" onClick={() => setIsOpen((prev) => !prev)}>
          <img src="/up-arrow-icon.svg" alt="Toggle Brain Dump" />
        </button>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Got something on your mind?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <button type="submit">Submit</button>
        </form>
      </section>
  );
};