import type { PageServerLoad } from './$types';
import { supabase } from '$lib/supabaseClient';

export const load: PageServerLoad = async ({ params }) => {

	return {
		thumbnailObjects: await fetchThumbnailObjects(),
    fullsizeObjects: await fetchFullsizeObjects()
	};
};

async function fetchThumbnailObjects() {
  const bucketName = "joseppinocom_thumbnails";
  const folderName = "img"

  const { data, error } = await supabase
    .storage
    .from(bucketName)
    .list(folderName, {
      limit: 1000,
      offset: 0,
    })

  if (error) throw error

  const Objects = data
    .filter(item => (item.id !== null && !item.name.startsWith('.'))) // exclude folders (folders have null id) and hidden files (starting with '.')
    .map(file => {
      const path = folderName ? `${folderName}/${file.name}` : file.name
      const { data: { publicUrl } } = supabase
        .storage
        .from(bucketName)
        .getPublicUrl(path)

      return { name: file.name, path, url: publicUrl }
    })

  // console.log(Objects);
  return Objects
}

async function fetchFullsizeObjects() {
  const bucketName = "joseppinocom_photos";
  const folderName = "img"

  const { data, error } = await supabase
    .storage
    .from(bucketName)
    .list(folderName, {
      limit: 1000,
      offset: 0,
    })

  if (error) throw error

  const Objects = data
    .filter(item => (item.id !== null && !item.name.startsWith('.'))) // exclude folders (folders have null id) and hidden files (starting with '.')
    .map(file => {
      const path = folderName ? `${folderName}/${file.name}` : file.name
      const { data: { publicUrl } } = supabase
        .storage
        .from(bucketName)
        .getPublicUrl(path)

      return { name: file.name, path, url: publicUrl }
    })

  // console.log(Objects);
  return Objects
}