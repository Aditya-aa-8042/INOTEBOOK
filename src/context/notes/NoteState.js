
import NoteContext from "./noteContext";
import { useState } from "react";

const NoteState = (props) => {
  const host = "http://localhost:5000";
  const notesInitial = [];
  const [notes, setNotes] = useState(notesInitial);

  // Get all Notes
  const getNotes = async () => {
    try{
    // API Call
    const response = await fetch(`${host}/api/notes/fetchallnotes`, {
      method: "GET",
      headers: {
       "Content-Type" : "application/json",
        "auth-token":
          localStorage.getItem('token')
      },
    });
    
  
  console.log(response); // Check the response
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const json = await response.json();
  console.log(json);
  setNotes(json);
} catch (error) {
  console.error("Failed to fetch notes:", error);
}
};



  // Add a Note
  const addNote = async (title, description, tag) => {
    // API Call
    try {
      const response = await fetch(`${host}/api/notes/addnote`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("token"),
        },
        body: JSON.stringify({ title, description, tag }),
      });

      if (!response.ok) {
        // Provide a helpful console message for debugging
        const text = await response.text().catch(() => null);
        throw new Error(`Failed to add note: ${response.status} ${response.statusText} ${text || ""}`);
      }

      const note = await response.json();
      setNotes(notes.concat(note));
    } catch (error) {
      console.error("Failed to add note:", error);
      // Re-throw if callers need to react, or return null to indicate failure
      return null;
    }
  };

  // Delete a Note
  const deleteNote = async (id) => {
    // API Call
    const response = await fetch(`${host}/api/notes/deletenote/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "auth-token":
          localStorage.getItem('token')
      },
    });
    const json = await response.json(); // Await the response correctly
    console.log(json) 
    console.log("Deleting the note with id" +id);

    const newNotes = notes.filter((note) => note._id !== id);
    setNotes(newNotes);
  };

  // Edit a Note
  const editNote = async (id, title, description, tag) => {
    // API Call
    try{
    const response = await fetch(`${host}/api/notes/updatenote/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "auth-token":
          localStorage.getItem('token')
      },
      body: JSON.stringify({ title, description, tag }),
    });
    if(!response.ok) throw new Error ("Failed to update note");

    const json = await response.json();
    console.log("Editing the note", json);}
    catch (error) {
      console.error("Error updating note:", error);
    
  };
  let newNotes = JSON.parse(JSON.stringify(notes))
    // Logic to edit note on the client side without mutating state directly
    // const newNotes = notes.map((note) =>
    //   note._id === id
    //     ? { ...note, title, description, tag } // Return a new object with updated values
    //     : note
    // );
    for(let index = 0; index < newNotes.length; index++){
      const element = newNotes[index];
      if(element._id === id){
        newNotes[index].title = title;
        newNotes[index].description = description;
        newNotes[index].tag = tag;
        break;
      }
     
    }
    setNotes(newNotes);
  };

  return (
    <NoteContext.Provider
      value={{ notes, addNote, deleteNote, editNote, getNotes }}
    >
      {props.children}
    </NoteContext.Provider>
  );
};

export default NoteState;
