<script>
    let { data } = $props();
</script>

<p>sowcloset help the youngest people to have better outfit</p>
{#if data.products.length === 0}

{:else}
    <ul>
        {#each data.products as product}
            <li>{product.name}:${product.price}</li>
            {#if product.image}
                <img src ={product.image_url} 
                alt={product.name} class="w-32" />
            {:else}
                <div
                    class="w-32 h-32 bg-base-300
         grid place-iteams-center"
                ></div>
            {/if}
        {/each}
    </ul>
{/if}
