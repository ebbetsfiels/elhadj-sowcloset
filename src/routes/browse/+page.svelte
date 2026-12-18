<script>
    import ProductCard from "#lib/ProductCard.svelte";
let { data } = $props();
</script>

  <div class="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">

        {#each data.products as product}
            <ProductCard {product}/>
            {/each}
        </div>
       