<script>
    let {data}=$props();
</script>
<h1>{data.product.name}</h1>
<p>{data.product.description}</p>
<p>${data.product.price}</p>
<button class="btn btn-primary"disabled>
    add to cart
</button>