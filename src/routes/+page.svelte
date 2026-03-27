<script lang="ts">
  import { RegularMasonryGrid as MasonryGrid, Frame } from '@masonry-grid/svelte'
	import type { PageProps } from './$types';
  import { onMount } from 'svelte';

	let { data }: PageProps = $props();

  let dialogBox: HTMLDialogElement;
  let selectedImageUrl: string = $state('');
  let shuffledThumbnails: any[] = $state([]);
  let frameWidth = $state(200);

  function handleImgClick(thumbnailObject: { name: string, url: string }) {
    selectedImageUrl = data.fullsizeObjects.find((obj) => obj.name === thumbnailObject.name)?.url || '';
    dialogBox.showModal();
  }

  function shuffleArray(array: any[]) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  onMount(() => {
    document.addEventListener('click', (event) => {
      if (event.target === dialogBox) {
        dialogBox.close();
        selectedImageUrl = '';
      }
    });
    shuffledThumbnails = shuffleArray([...data.thumbnailObjects]);
  });
  

</script>

<MasonryGrid
  frameWidth={frameWidth}
  gap={10}
>
  {#each shuffledThumbnails as thumbnailObject}
    <Frame width={4} height={4}>
      <!-- svelte-ignore a11y_click_events_have_key_events -->
      <!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
      <img class="thumbnail" src={thumbnailObject.url} alt='' onclick={() => handleImgClick(thumbnailObject)}/>
    </Frame>
  {/each}
</MasonryGrid>

<dialog bind:this={dialogBox}>
  <img class="fullsize" src={selectedImageUrl} alt="">
</dialog>

<style>
  .thumbnail {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .thumbnail:hover {
    transform: scale(1.05);
    transition: transform 0.3s ease;
    cursor: pointer;
    border: 1px solid #d8dade;
    border-radius: 2px;
  }

  .fullsize {
    max-width: 90vw;
    max-height: 90vh;
    object-fit: contain;
  }
</style>  