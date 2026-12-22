<script>
    import ProductCard from "#lib/ProductCard.svelte";
let { data } = $props();
</script>
       <form method="GET" class="flex flex-wrap gap-2">
       <label>
        search
        <input name="q" value={data.q} class="input"/>
       </label>
       <button class="btn btn-primary">search</button>
       </form>
       
  <div class="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">

        {#each data.products as product}
            <ProductCard {product}/>
            {/each}
        </div>
       <p>you searched for:{data.q}</p>
