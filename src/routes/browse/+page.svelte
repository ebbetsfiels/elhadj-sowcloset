<script>
let {data}=$props();
</script>
<p>sowcloset help the youngest people to have better outfit</p>

export function load(){
    console.log("hello from server")
}
<p>{data.products.length}</p>
<pre>{JSON.stringify(data.products, null,2)}</pre>