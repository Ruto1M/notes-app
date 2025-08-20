import { useState } from 'react';
import { MdDeleteForever, MdEdit } from 'react-icons/md';

const Note = ({ id, text, date, handleDeleteNote, handleEditNote }) => {
	const [isEditing, setIsEditing] = useState(false);
	const [editText, setEditText] = useState(text);

	const handleSaveClick = () => {
		if (editText.trim().length > 0) {
			handleEditNote(id, editText);
			setIsEditing(false);
		}
	};

	return (
		<div className='note'>
			{isEditing ? (
				<textarea
					value={editText}
					onChange={(e) => setEditText(e.target.value)}
					rows='8'
				/>
			) : (
				<span>{text}</span>
			)}

			<div className='note-footer'>
				<small>{date}</small>
				<div>
					{isEditing ? (
						<button className='save' onClick={handleSaveClick}>
							Save
						</button>
					) : (
						<MdEdit
							onClick={() => setIsEditing(true)}
							className='delete-icon'
							size='1.3em'
						/>
					)}
					<MdDeleteForever
						onClick={() => handleDeleteNote(id)}
						className='delete-icon'
						size='1.3em'
						style={{ marginLeft: '0.5rem' }}
					/>
				</div>
			</div>
		</div>
	);
};

export default Note;
