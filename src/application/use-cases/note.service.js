async getPublicNote(id) {
    const note = await this.noteRepository.findById(id);

    if (!note) {
        throw new Error("Note not found");
    }

    if (note.isPrivate) {
        throw new Error("This note is private");
    }

    return note;
}