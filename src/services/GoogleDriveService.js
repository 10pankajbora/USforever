const FOLDER_ID = import.meta.env.VITE_GOOGLE_FOLDER_ID;
const API_KEY = import.meta.env.VITE_GOOGLE_DRIVE_API_KEY;

export const fetchDriveFiles = async () => {
  try {
    const query = `'${FOLDER_ID}' in parents and mimeType != 'application/vnd.google-apps.folder' and trashed = false`;
    const encodedQuery = encodeURIComponent(query);

    const response = await fetch(
      `https://www.googleapis.com/drive/v3/files?q=${encodedQuery}&key=${API_KEY}&fields=files(id,name,mimeType,thumbnailLink)&pageSize=1000`
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.error('Google Drive API error:', errorData);
      throw new Error('Failed to fetch files from Google Drive');
    }

    const data = await response.json();

    if (!data.files || data.files.length === 0) {
      console.warn('No files found in Google Drive folder');
      return [];
    }

    return data.files
      .map(file => {
        const isImage = file.mimeType.startsWith('image/') || /\.(heic|heif|jpg|jpeg|png|gif|webp)$/i.test(file.name);
        const isVideo = file.mimeType.startsWith('video/') || /\.(mov|mp4|webm|avi)$/i.test(file.name);
        return { ...file, isImage, isVideo };
      })
      .filter(file => file.isImage || file.isVideo)
      .map(file => ({
        id: file.id,
        name: file.name,
        url: file.isImage
          ? (file.thumbnailLink ? file.thumbnailLink.replace('=s220', '=s1080') : `https://www.googleapis.com/drive/v3/files/${file.id}?alt=media&key=${API_KEY}`)
          : `https://www.googleapis.com/drive/v3/files/${file.id}?alt=media&key=${API_KEY}`,
        isVideo: file.isVideo,
        isImage: file.isImage,
        mimeType: file.mimeType
      }))
      .sort((a, b) => {
        return a.name.localeCompare(b.name);
      });
  } catch (error) {
    console.error('Error fetching Google Drive files:', error);
    return [];
  }
};
