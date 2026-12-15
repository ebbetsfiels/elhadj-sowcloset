import {db} from '#lib/server/db.js'
export async function load(){
    const [products]= db.query(
        'SELECT*FROM `product`3 ORDER BY`price`DESC LIMIT 3`; '
    );
    console.log(products)

return {products};
}
    