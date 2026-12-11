import './braindump.css';
import { useState } from 'react';

export default function BrainDumpInput() {
  return (
      
      <section className={`brain-dump-input ${isOpen ? 'open' : 'closed'}`} id="brain-dump-input">
        <form>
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
