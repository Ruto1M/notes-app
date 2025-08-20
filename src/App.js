import { useState, useEffect } from 'react';
import { nanoid } from 'nanoid';
import NotesList from './components/NotesList';
import Search from './components/Search';
import Header from './components/Header';
import './index.css';

const App = () => {
  const getInitialNotes = () => {
    try {
      const savedNotes = localStorage.getItem('react-notes-app-data');
      return savedNotes ? JSON.parse(savedNotes) : [];
    } catch (err) {
      console.error('Failed to load notes from localStorage:', err);
      return [];
    }
  };

const [notes, setNotes] = useState(getInitialNotes);


	const [searchText, setSearchText] = useState('');
	const [darkMode, setDarkMode] = useState(false);

	useEffect(() => {
		try {
			const savedNotes = JSON.parse(
				localStorage.getItem('react-notes-app-data')
			);
			if (savedNotes) {
				setNotes(savedNotes);
			}
		} catch (e) {
			console.error('Could not load notes from localStorage', e);
		}
	}, []);

	useEffect(() => {
		localStorage.setItem(
			'react-notes-app-data',
			JSON.stringify(notes)
		);
	}, [notes]);

	const addNote = (text) => {
		const date = new Date();
		const newNote = {
			id: nanoid(),
			text,
			date: date.toLocaleDateString(),
		};
		setNotes([...notes, newNote]);
	};

	const deleteNote = (id) => {
		setNotes(notes.filter((note) => note.id !== id));
	};

  const editNote = (id, newText) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === id ? { ...note, text: newText } : note
      )
    );
  };

	return (
		<div className={`${darkMode ? 'dark-mode' : ''}`}>
			<div className='container'>
				<Header handleToggleDarkMode={() => setDarkMode(prev => !prev)} />
				<Search handleSearchNote={setSearchText} />
        <NotesList
          notes={notes.filter((note) =>
            note.text.toLowerCase().includes(searchText.toLowerCase())
          )}
          handleAddNote={addNote}
          handleDeleteNote={deleteNote}
          handleEditNote={editNote} // ✅ Add this
        />
			</div>
		</div>
	);
};

export default App;
