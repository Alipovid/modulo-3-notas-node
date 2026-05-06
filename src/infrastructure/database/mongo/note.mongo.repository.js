const note = new NoteModel({
    title: noteEntity.title,
    content: noteEntity.content,
    imageUrl: noteEntity.imageUrl,
    isPrivate: noteEntity.isPrivate,
    password: noteEntity.password,
    userId: noteEntity.userId,
    categoryId: noteEntity.categoryId // 🔥 NUEVO
});