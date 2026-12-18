<script>
    import ProductCard from "#lib/ProductCard.svelte";
let { data } = $props();
</script>

<h1 class="text-3xl">Sowcloset</h1>
<p>a online store that sell clothes shoes and jacket vcome of the product is designer</p>
 <div class="grid gap-4">
  {#each data.products as product}
            <ProductCard {product}/>
            {/each} </div>