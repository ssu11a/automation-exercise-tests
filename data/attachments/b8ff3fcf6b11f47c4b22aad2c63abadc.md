# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: regression/cart.spec.ts >> Order cases >> Verify address details in checkout page
- Location: tests/regression/cart.spec.ts:23:7

# Error details

```
SyntaxError: Unexpected token '<', "<html><hea"... is not valid JSON
```

# Page snapshot

```yaml
- generic [active] [ref=f39e1]:
  - banner [ref=f39e2]:
    - generic [ref=f39e5]:
      - link [ref=f39e8] [cursor=pointer]:
        - /url: /
        - img "Website for automation practice" [ref=f39e9]
      - list [ref=f39e12]:
        - listitem [ref=f39e13]:
          - link " Home" [ref=f39e14] [cursor=pointer]:
            - /url: /
            - generic [ref=f39e15]: 
            - text: Home
        - listitem [ref=f39e16]:
          - link " Products" [ref=f39e17] [cursor=pointer]:
            - /url: /products
            - generic [ref=f39e18]: 
            - text: Products
        - listitem [ref=f39e19]:
          - link " Cart" [ref=f39e20] [cursor=pointer]:
            - /url: /view_cart
            - generic [ref=f39e21]: 
            - text: Cart
        - listitem [ref=f39e22]:
          - link " Signup / Login" [ref=f39e23] [cursor=pointer]:
            - /url: /login
            - generic [ref=f39e24]: 
            - text: Signup / Login
        - listitem [ref=f39e25]:
          - link " Test Cases" [ref=f39e26] [cursor=pointer]:
            - /url: /test_cases
            - generic [ref=f39e27]: 
            - text: Test Cases
        - listitem [ref=f39e28]:
          - link " API Testing" [ref=f39e29] [cursor=pointer]:
            - /url: /api_list
            - generic [ref=f39e30]: 
            - text: API Testing
        - listitem [ref=f39e31]:
          - link " Video Tutorials" [ref=f39e32] [cursor=pointer]:
            - /url: https://www.youtube.com/c/AutomationExercise
            - generic [ref=f39e33]: 
            - text: Video Tutorials
        - listitem [ref=f39e34]:
          - link " Contact us" [ref=f39e35] [cursor=pointer]:
            - /url: /contact_us
            - generic [ref=f39e36]: 
            - text: Contact us
  - generic [ref=f39e41]:
    - list [ref=f39e42]:
      - listitem [ref=f39e43] [cursor=pointer]
      - listitem [ref=f39e44] [cursor=pointer]
      - listitem [ref=f39e45] [cursor=pointer]
    - generic [ref=f39e46]:
      - generic:
        - generic [ref=f39e47]:
          - heading "AutomationExercise" [level=1] [ref=f39e48]
          - heading "Full-Fledged practice website for Automation Engineers" [level=2] [ref=f39e49]
          - paragraph [ref=f39e50]: All QA engineers can use this website for automation practice and API testing either they are at beginner or advance level. This is for everybody to help them brush up their automation skills.
          - link [ref=f39e51] [cursor=pointer]:
            - /url: /test_cases
            - button "Test Cases" [ref=f39e52]
          - link [ref=f39e53] [cursor=pointer]:
            - /url: /api_list
            - button "APIs list for practice" [ref=f39e54]
        - img "demo website for practice" [ref=f39e56]
    - link "" [ref=f39e57] [cursor=pointer]:
      - /url: "#slider-carousel"
    - link "" [ref=f39e59] [cursor=pointer]:
      - /url: "#slider-carousel"
  - generic [ref=f39e63]:
    - generic [ref=f39e65]:
      - heading "Category" [level=2] [ref=f39e66]
      - generic [ref=f39e67]:
        - heading [level=4] [ref=f39e70]:
          - link " Women" [ref=f39e71] [cursor=pointer]:
            - /url: "#Women"
            - generic [ref=f39e72]: 
            - text: Women
        - heading [level=4] [ref=f39e76]:
          - link " Men" [ref=f39e77] [cursor=pointer]:
            - /url: "#Men"
            - generic [ref=f39e78]: 
            - text: Men
        - heading [level=4] [ref=f39e82]:
          - link " Kids" [ref=f39e83] [cursor=pointer]:
            - /url: "#Kids"
            - generic [ref=f39e84]: 
            - text: Kids
      - generic [ref=f39e86]:
        - heading "Brands" [level=2] [ref=f39e87]
        - list [ref=f39e89]:
          - listitem [ref=f39e90]:
            - link "(6) Polo" [ref=f39e91] [cursor=pointer]:
              - /url: /brand_products/Polo
              - generic [ref=f39e92]: (6)
              - text: Polo
          - listitem [ref=f39e93]:
            - link "(5) H&M" [ref=f39e94] [cursor=pointer]:
              - /url: /brand_products/H&M
              - generic [ref=f39e95]: (5)
              - text: H&M
          - listitem [ref=f39e96]:
            - link "(5) Madame" [ref=f39e97] [cursor=pointer]:
              - /url: /brand_products/Madame
              - generic [ref=f39e98]: (5)
              - text: Madame
          - listitem [ref=f39e99]:
            - link "(3) Mast & Harbour" [ref=f39e100] [cursor=pointer]:
              - /url: /brand_products/Mast & Harbour
              - generic [ref=f39e101]: (3)
              - text: Mast & Harbour
          - listitem [ref=f39e102]:
            - link "(4) Babyhug" [ref=f39e103] [cursor=pointer]:
              - /url: /brand_products/Babyhug
              - generic [ref=f39e104]: (4)
              - text: Babyhug
          - listitem [ref=f39e105]:
            - link "(3) Allen Solly Junior" [ref=f39e106] [cursor=pointer]:
              - /url: /brand_products/Allen Solly Junior
              - generic [ref=f39e107]: (3)
              - text: Allen Solly Junior
          - listitem [ref=f39e108]:
            - link "(3) Kookie Kids" [ref=f39e109] [cursor=pointer]:
              - /url: /brand_products/Kookie Kids
              - generic [ref=f39e110]: (3)
              - text: Kookie Kids
          - listitem [ref=f39e111]:
            - link "(5) Biba" [ref=f39e112] [cursor=pointer]:
              - /url: /brand_products/Biba
              - generic [ref=f39e113]: (5)
              - text: Biba
    - generic [ref=f39e114]:
      - generic [ref=f39e115]:
        - heading "Features Items" [level=2] [ref=f39e116]
        - generic [ref=f39e118]:
          - generic [ref=f39e119]:
            - generic [ref=f39e120]:
              - img "ecommerce website products" [ref=f39e121]
              - heading "Rs. 500" [level=2] [ref=f39e122]
              - paragraph [ref=f39e123]: Blue Top
              - generic [ref=f39e124] [cursor=pointer]:
                - generic [ref=f39e125]: 
                - text: Add to cart
            - generic [ref=f39e126]:
              - heading "Rs. 500" [level=2] [ref=f39e127]
              - paragraph [ref=f39e128]: Blue Top
              - generic [ref=f39e129] [cursor=pointer]:
                - generic [ref=f39e130]: 
                - text: Add to cart
          - list [ref=f39e132]:
            - listitem [ref=f39e133]:
              - link " View Product" [ref=f39e134] [cursor=pointer]:
                - /url: /product_details/1
                - generic [ref=f39e135]: 
                - text: View Product
        - generic [ref=f39e137]:
          - generic [ref=f39e138]:
            - generic [ref=f39e139]:
              - img "ecommerce website products" [ref=f39e140]
              - heading "Rs. 400" [level=2] [ref=f39e141]
              - paragraph [ref=f39e142]: Men Tshirt
              - generic [ref=f39e143] [cursor=pointer]:
                - generic [ref=f39e144]: 
                - text: Add to cart
            - generic [ref=f39e145]:
              - heading "Rs. 400" [level=2] [ref=f39e146]
              - paragraph [ref=f39e147]: Men Tshirt
              - generic [ref=f39e148] [cursor=pointer]:
                - generic [ref=f39e149]: 
                - text: Add to cart
          - list [ref=f39e151]:
            - listitem [ref=f39e152]:
              - link " View Product" [ref=f39e153] [cursor=pointer]:
                - /url: /product_details/2
                - generic [ref=f39e154]: 
                - text: View Product
        - generic [ref=f39e156]:
          - generic [ref=f39e157]:
            - generic [ref=f39e158]:
              - img "ecommerce website products" [ref=f39e159]
              - heading "Rs. 1000" [level=2] [ref=f39e160]
              - paragraph [ref=f39e161]: Sleeveless Dress
              - generic [ref=f39e162] [cursor=pointer]:
                - generic [ref=f39e163]: 
                - text: Add to cart
            - generic [ref=f39e164]:
              - heading "Rs. 1000" [level=2] [ref=f39e165]
              - paragraph [ref=f39e166]: Sleeveless Dress
              - generic [ref=f39e167] [cursor=pointer]:
                - generic [ref=f39e168]: 
                - text: Add to cart
          - list [ref=f39e170]:
            - listitem [ref=f39e171]:
              - link " View Product" [ref=f39e172] [cursor=pointer]:
                - /url: /product_details/3
                - generic [ref=f39e173]: 
                - text: View Product
        - generic [ref=f39e175]:
          - generic [ref=f39e176]:
            - generic [ref=f39e177]:
              - img "ecommerce website products" [ref=f39e178]
              - heading "Rs. 1500" [level=2] [ref=f39e179]
              - paragraph [ref=f39e180]: Stylish Dress
              - generic [ref=f39e181] [cursor=pointer]:
                - generic [ref=f39e182]: 
                - text: Add to cart
            - generic [ref=f39e183]:
              - heading "Rs. 1500" [level=2] [ref=f39e184]
              - paragraph [ref=f39e185]: Stylish Dress
              - generic [ref=f39e186] [cursor=pointer]:
                - generic [ref=f39e187]: 
                - text: Add to cart
          - list [ref=f39e189]:
            - listitem [ref=f39e190]:
              - link " View Product" [ref=f39e191] [cursor=pointer]:
                - /url: /product_details/4
                - generic [ref=f39e192]: 
                - text: View Product
        - generic [ref=f39e194]:
          - generic [ref=f39e195]:
            - generic [ref=f39e196]:
              - img "ecommerce website products" [ref=f39e197]
              - heading "Rs. 600" [level=2] [ref=f39e198]
              - paragraph [ref=f39e199]: Winter Top
              - generic [ref=f39e200] [cursor=pointer]:
                - generic [ref=f39e201]: 
                - text: Add to cart
            - generic [ref=f39e202]:
              - heading "Rs. 600" [level=2] [ref=f39e203]
              - paragraph [ref=f39e204]: Winter Top
              - generic [ref=f39e205] [cursor=pointer]:
                - generic [ref=f39e206]: 
                - text: Add to cart
          - list [ref=f39e208]:
            - listitem [ref=f39e209]:
              - link " View Product" [ref=f39e210] [cursor=pointer]:
                - /url: /product_details/5
                - generic [ref=f39e211]: 
                - text: View Product
        - generic [ref=f39e213]:
          - generic [ref=f39e214]:
            - generic [ref=f39e215]:
              - img "ecommerce website products" [ref=f39e216]
              - heading "Rs. 400" [level=2] [ref=f39e217]
              - paragraph [ref=f39e218]: Summer White Top
              - generic [ref=f39e219] [cursor=pointer]:
                - generic [ref=f39e220]: 
                - text: Add to cart
            - generic [ref=f39e221]:
              - heading "Rs. 400" [level=2] [ref=f39e222]
              - paragraph [ref=f39e223]: Summer White Top
              - generic [ref=f39e224] [cursor=pointer]:
                - generic [ref=f39e225]: 
                - text: Add to cart
          - list [ref=f39e227]:
            - listitem [ref=f39e228]:
              - link " View Product" [ref=f39e229] [cursor=pointer]:
                - /url: /product_details/6
                - generic [ref=f39e230]: 
                - text: View Product
        - generic [ref=f39e232]:
          - generic [ref=f39e233]:
            - generic [ref=f39e234]:
              - img "ecommerce website products" [ref=f39e235]
              - heading "Rs. 1000" [level=2] [ref=f39e236]
              - paragraph [ref=f39e237]: Madame Top For Women
              - generic [ref=f39e238] [cursor=pointer]:
                - generic [ref=f39e239]: 
                - text: Add to cart
            - generic [ref=f39e240]:
              - heading "Rs. 1000" [level=2] [ref=f39e241]
              - paragraph [ref=f39e242]: Madame Top For Women
              - generic [ref=f39e243] [cursor=pointer]:
                - generic [ref=f39e244]: 
                - text: Add to cart
          - list [ref=f39e246]:
            - listitem [ref=f39e247]:
              - link " View Product" [ref=f39e248] [cursor=pointer]:
                - /url: /product_details/7
                - generic [ref=f39e249]: 
                - text: View Product
        - generic [ref=f39e251]:
          - generic [ref=f39e252]:
            - generic [ref=f39e253]:
              - img "ecommerce website products" [ref=f39e254]
              - heading "Rs. 700" [level=2] [ref=f39e255]
              - paragraph [ref=f39e256]: Fancy Green Top
              - generic [ref=f39e257] [cursor=pointer]:
                - generic [ref=f39e258]: 
                - text: Add to cart
            - generic [ref=f39e259]:
              - heading "Rs. 700" [level=2] [ref=f39e260]
              - paragraph [ref=f39e261]: Fancy Green Top
              - generic [ref=f39e262] [cursor=pointer]:
                - generic [ref=f39e263]: 
                - text: Add to cart
          - list [ref=f39e265]:
            - listitem [ref=f39e266]:
              - link " View Product" [ref=f39e267] [cursor=pointer]:
                - /url: /product_details/8
                - generic [ref=f39e268]: 
                - text: View Product
        - generic [ref=f39e270]:
          - generic [ref=f39e271]:
            - generic [ref=f39e272]:
              - img "ecommerce website products" [ref=f39e273]
              - heading "Rs. 499" [level=2] [ref=f39e274]
              - paragraph [ref=f39e275]: Sleeves Printed Top - White
              - generic [ref=f39e276] [cursor=pointer]:
                - generic [ref=f39e277]: 
                - text: Add to cart
            - generic [ref=f39e278]:
              - heading "Rs. 499" [level=2] [ref=f39e279]
              - paragraph [ref=f39e280]: Sleeves Printed Top - White
              - generic [ref=f39e281] [cursor=pointer]:
                - generic [ref=f39e282]: 
                - text: Add to cart
          - list [ref=f39e284]:
            - listitem [ref=f39e285]:
              - link " View Product" [ref=f39e286] [cursor=pointer]:
                - /url: /product_details/11
                - generic [ref=f39e287]: 
                - text: View Product
        - generic [ref=f39e289]:
          - generic [ref=f39e290]:
            - generic [ref=f39e291]:
              - img "ecommerce website products" [ref=f39e292]
              - heading "Rs. 359" [level=2] [ref=f39e293]
              - paragraph [ref=f39e294]: Half Sleeves Top Schiffli Detailing - Pink
              - generic [ref=f39e295] [cursor=pointer]:
                - generic [ref=f39e296]: 
                - text: Add to cart
            - generic [ref=f39e297]:
              - heading "Rs. 359" [level=2] [ref=f39e298]
              - paragraph [ref=f39e299]: Half Sleeves Top Schiffli Detailing - Pink
              - generic [ref=f39e300] [cursor=pointer]:
                - generic [ref=f39e301]: 
                - text: Add to cart
          - list [ref=f39e303]:
            - listitem [ref=f39e304]:
              - link " View Product" [ref=f39e305] [cursor=pointer]:
                - /url: /product_details/12
                - generic [ref=f39e306]: 
                - text: View Product
        - generic [ref=f39e308]:
          - generic [ref=f39e309]:
            - generic [ref=f39e310]:
              - img "ecommerce website products" [ref=f39e311]
              - heading "Rs. 278" [level=2] [ref=f39e312]
              - paragraph [ref=f39e313]: Frozen Tops For Kids
              - generic [ref=f39e314] [cursor=pointer]:
                - generic [ref=f39e315]: 
                - text: Add to cart
            - generic [ref=f39e316]:
              - heading "Rs. 278" [level=2] [ref=f39e317]
              - paragraph [ref=f39e318]: Frozen Tops For Kids
              - generic [ref=f39e319] [cursor=pointer]:
                - generic [ref=f39e320]: 
                - text: Add to cart
          - list [ref=f39e322]:
            - listitem [ref=f39e323]:
              - link " View Product" [ref=f39e324] [cursor=pointer]:
                - /url: /product_details/13
                - generic [ref=f39e325]: 
                - text: View Product
        - generic [ref=f39e327]:
          - generic [ref=f39e328]:
            - generic [ref=f39e329]:
              - img "ecommerce website products" [ref=f39e330]
              - heading "Rs. 679" [level=2] [ref=f39e331]
              - paragraph [ref=f39e332]: Full Sleeves Top Cherry - Pink
              - generic [ref=f39e333] [cursor=pointer]:
                - generic [ref=f39e334]: 
                - text: Add to cart
            - generic [ref=f39e335]:
              - heading "Rs. 679" [level=2] [ref=f39e336]
              - paragraph [ref=f39e337]: Full Sleeves Top Cherry - Pink
              - generic [ref=f39e338] [cursor=pointer]:
                - generic [ref=f39e339]: 
                - text: Add to cart
          - list [ref=f39e341]:
            - listitem [ref=f39e342]:
              - link " View Product" [ref=f39e343] [cursor=pointer]:
                - /url: /product_details/14
                - generic [ref=f39e344]: 
                - text: View Product
        - generic [ref=f39e346]:
          - generic [ref=f39e347]:
            - generic [ref=f39e348]:
              - img "ecommerce website products" [ref=f39e349]
              - heading "Rs. 315" [level=2] [ref=f39e350]
              - paragraph [ref=f39e351]: Printed Off Shoulder Top - White
              - generic [ref=f39e352] [cursor=pointer]:
                - generic [ref=f39e353]: 
                - text: Add to cart
            - generic [ref=f39e354]:
              - heading "Rs. 315" [level=2] [ref=f39e355]
              - paragraph [ref=f39e356]: Printed Off Shoulder Top - White
              - generic [ref=f39e357] [cursor=pointer]:
                - generic [ref=f39e358]: 
                - text: Add to cart
          - list [ref=f39e360]:
            - listitem [ref=f39e361]:
              - link " View Product" [ref=f39e362] [cursor=pointer]:
                - /url: /product_details/15
                - generic [ref=f39e363]: 
                - text: View Product
        - generic [ref=f39e365]:
          - generic [ref=f39e366]:
            - generic [ref=f39e367]:
              - img "ecommerce website products" [ref=f39e368]
              - heading "Rs. 478" [level=2] [ref=f39e369]
              - paragraph [ref=f39e370]: Sleeves Top and Short - Blue & Pink
              - generic [ref=f39e371] [cursor=pointer]:
                - generic [ref=f39e372]: 
                - text: Add to cart
            - generic [ref=f39e373]:
              - heading "Rs. 478" [level=2] [ref=f39e374]
              - paragraph [ref=f39e375]: Sleeves Top and Short - Blue & Pink
              - generic [ref=f39e376] [cursor=pointer]:
                - generic [ref=f39e377]: 
                - text: Add to cart
          - list [ref=f39e379]:
            - listitem [ref=f39e380]:
              - link " View Product" [ref=f39e381] [cursor=pointer]:
                - /url: /product_details/16
                - generic [ref=f39e382]: 
                - text: View Product
        - generic [ref=f39e384]:
          - generic [ref=f39e385]:
            - generic [ref=f39e386]:
              - img "ecommerce website products" [ref=f39e387]
              - heading "Rs. 1200" [level=2] [ref=f39e388]
              - paragraph [ref=f39e389]: Little Girls Mr. Panda Shirt
              - generic [ref=f39e390] [cursor=pointer]:
                - generic [ref=f39e391]: 
                - text: Add to cart
            - generic [ref=f39e392]:
              - heading "Rs. 1200" [level=2] [ref=f39e393]
              - paragraph [ref=f39e394]: Little Girls Mr. Panda Shirt
              - generic [ref=f39e395] [cursor=pointer]:
                - generic [ref=f39e396]: 
                - text: Add to cart
          - list [ref=f39e398]:
            - listitem [ref=f39e399]:
              - link " View Product" [ref=f39e400] [cursor=pointer]:
                - /url: /product_details/18
                - generic [ref=f39e401]: 
                - text: View Product
        - generic [ref=f39e403]:
          - generic [ref=f39e404]:
            - generic [ref=f39e405]:
              - img "ecommerce website products" [ref=f39e406]
              - heading "Rs. 1050" [level=2] [ref=f39e407]
              - paragraph [ref=f39e408]: Sleeveless Unicorn Patch Gown - Pink
              - generic [ref=f39e409] [cursor=pointer]:
                - generic [ref=f39e410]: 
                - text: Add to cart
            - generic [ref=f39e411]:
              - heading "Rs. 1050" [level=2] [ref=f39e412]
              - paragraph [ref=f39e413]: Sleeveless Unicorn Patch Gown - Pink
              - generic [ref=f39e414] [cursor=pointer]:
                - generic [ref=f39e415]: 
                - text: Add to cart
          - list [ref=f39e417]:
            - listitem [ref=f39e418]:
              - link " View Product" [ref=f39e419] [cursor=pointer]:
                - /url: /product_details/19
                - generic [ref=f39e420]: 
                - text: View Product
        - generic [ref=f39e422]:
          - generic [ref=f39e423]:
            - generic [ref=f39e424]:
              - img "ecommerce website products" [ref=f39e425]
              - heading "Rs. 1190" [level=2] [ref=f39e426]
              - paragraph [ref=f39e427]: Cotton Mull Embroidered Dress
              - generic [ref=f39e428] [cursor=pointer]:
                - generic [ref=f39e429]: 
                - text: Add to cart
            - generic [ref=f39e430]:
              - heading "Rs. 1190" [level=2] [ref=f39e431]
              - paragraph [ref=f39e432]: Cotton Mull Embroidered Dress
              - generic [ref=f39e433] [cursor=pointer]:
                - generic [ref=f39e434]: 
                - text: Add to cart
          - list [ref=f39e436]:
            - listitem [ref=f39e437]:
              - link " View Product" [ref=f39e438] [cursor=pointer]:
                - /url: /product_details/20
                - generic [ref=f39e439]: 
                - text: View Product
        - generic [ref=f39e441]:
          - generic [ref=f39e442]:
            - generic [ref=f39e443]:
              - img "ecommerce website products" [ref=f39e444]
              - heading "Rs. 1530" [level=2] [ref=f39e445]
              - paragraph [ref=f39e446]: Blue Cotton Indie Mickey Dress
              - generic [ref=f39e447] [cursor=pointer]:
                - generic [ref=f39e448]: 
                - text: Add to cart
            - generic [ref=f39e449]:
              - heading "Rs. 1530" [level=2] [ref=f39e450]
              - paragraph [ref=f39e451]: Blue Cotton Indie Mickey Dress
              - generic [ref=f39e452] [cursor=pointer]:
                - generic [ref=f39e453]: 
                - text: Add to cart
          - list [ref=f39e455]:
            - listitem [ref=f39e456]:
              - link " View Product" [ref=f39e457] [cursor=pointer]:
                - /url: /product_details/21
                - generic [ref=f39e458]: 
                - text: View Product
        - generic [ref=f39e460]:
          - generic [ref=f39e461]:
            - generic [ref=f39e462]:
              - img "ecommerce website products" [ref=f39e463]
              - heading "Rs. 1600" [level=2] [ref=f39e464]
              - paragraph [ref=f39e465]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
              - generic [ref=f39e466] [cursor=pointer]:
                - generic [ref=f39e467]: 
                - text: Add to cart
            - generic [ref=f39e468]:
              - heading "Rs. 1600" [level=2] [ref=f39e469]
              - paragraph [ref=f39e470]: Long Maxi Tulle Fancy Dress Up Outfits -Pink
              - generic [ref=f39e471] [cursor=pointer]:
                - generic [ref=f39e472]: 
                - text: Add to cart
          - list [ref=f39e474]:
            - listitem [ref=f39e475]:
              - link " View Product" [ref=f39e476] [cursor=pointer]:
                - /url: /product_details/22
                - generic [ref=f39e477]: 
                - text: View Product
        - generic [ref=f39e479]:
          - generic [ref=f39e480]:
            - generic [ref=f39e481]:
              - img "ecommerce website products" [ref=f39e482]
              - heading "Rs. 1100" [level=2] [ref=f39e483]
              - paragraph [ref=f39e484]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
              - generic [ref=f39e485] [cursor=pointer]:
                - generic [ref=f39e486]: 
                - text: Add to cart
            - generic [ref=f39e487]:
              - heading "Rs. 1100" [level=2] [ref=f39e488]
              - paragraph [ref=f39e489]: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
              - generic [ref=f39e490] [cursor=pointer]:
                - generic [ref=f39e491]: 
                - text: Add to cart
          - list [ref=f39e493]:
            - listitem [ref=f39e494]:
              - link " View Product" [ref=f39e495] [cursor=pointer]:
                - /url: /product_details/23
                - generic [ref=f39e496]: 
                - text: View Product
        - generic [ref=f39e498]:
          - generic [ref=f39e499]:
            - generic [ref=f39e500]:
              - img "ecommerce website products" [ref=f39e501]
              - heading "Rs. 849" [level=2] [ref=f39e502]
              - paragraph [ref=f39e503]: Colour Blocked Shirt – Sky Blue
              - generic [ref=f39e504] [cursor=pointer]:
                - generic [ref=f39e505]: 
                - text: Add to cart
            - generic [ref=f39e506]:
              - heading "Rs. 849" [level=2] [ref=f39e507]
              - paragraph [ref=f39e508]: Colour Blocked Shirt – Sky Blue
              - generic [ref=f39e509] [cursor=pointer]:
                - generic [ref=f39e510]: 
                - text: Add to cart
          - list [ref=f39e512]:
            - listitem [ref=f39e513]:
              - link " View Product" [ref=f39e514] [cursor=pointer]:
                - /url: /product_details/24
                - generic [ref=f39e515]: 
                - text: View Product
        - generic [ref=f39e517]:
          - generic [ref=f39e518]:
            - generic [ref=f39e519]:
              - img "ecommerce website products" [ref=f39e520]
              - heading "Rs. 1299" [level=2] [ref=f39e521]
              - paragraph [ref=f39e522]: Pure Cotton V-Neck T-Shirt
              - generic [ref=f39e523] [cursor=pointer]:
                - generic [ref=f39e524]: 
                - text: Add to cart
            - generic [ref=f39e525]:
              - heading "Rs. 1299" [level=2] [ref=f39e526]
              - paragraph [ref=f39e527]: Pure Cotton V-Neck T-Shirt
              - generic [ref=f39e528] [cursor=pointer]:
                - generic [ref=f39e529]: 
                - text: Add to cart
          - list [ref=f39e531]:
            - listitem [ref=f39e532]:
              - link " View Product" [ref=f39e533] [cursor=pointer]:
                - /url: /product_details/28
                - generic [ref=f39e534]: 
                - text: View Product
        - generic [ref=f39e536]:
          - generic [ref=f39e537]:
            - generic [ref=f39e538]:
              - img "ecommerce website products"
              - heading "Rs. 1000" [level=2] [ref=f39e539]
              - paragraph [ref=f39e540]: Green Side Placket Detail T-Shirt
              - generic [ref=f39e541] [cursor=pointer]:
                - generic [ref=f39e542]: 
                - text: Add to cart
            - generic [ref=f39e543]:
              - heading "Rs. 1000" [level=2] [ref=f39e544]
              - paragraph [ref=f39e545]: Green Side Placket Detail T-Shirt
              - generic [ref=f39e546] [cursor=pointer]:
                - generic [ref=f39e547]: 
                - text: Add to cart
          - list [ref=f39e549]:
            - listitem [ref=f39e550]:
              - link " View Product" [ref=f39e551] [cursor=pointer]:
                - /url: /product_details/29
                - generic [ref=f39e552]: 
                - text: View Product
        - generic [ref=f39e554]:
          - generic [ref=f39e555]:
            - generic [ref=f39e556]:
              - img "ecommerce website products" [ref=f39e557]
              - heading "Rs. 1500" [level=2] [ref=f39e558]
              - paragraph [ref=f39e559]: Premium Polo T-Shirts
              - generic [ref=f39e560] [cursor=pointer]:
                - generic [ref=f39e561]: 
                - text: Add to cart
            - generic [ref=f39e562]:
              - heading "Rs. 1500" [level=2] [ref=f39e563]
              - paragraph [ref=f39e564]: Premium Polo T-Shirts
              - generic [ref=f39e565] [cursor=pointer]:
                - generic [ref=f39e566]: 
                - text: Add to cart
          - list [ref=f39e568]:
            - listitem [ref=f39e569]:
              - link " View Product" [ref=f39e570] [cursor=pointer]:
                - /url: /product_details/30
                - generic [ref=f39e571]: 
                - text: View Product
        - generic [ref=f39e573]:
          - generic [ref=f39e574]:
            - generic [ref=f39e575]:
              - img "ecommerce website products" [ref=f39e576]
              - heading "Rs. 850" [level=2] [ref=f39e577]
              - paragraph [ref=f39e578]: Pure Cotton Neon Green Tshirt
              - generic [ref=f39e579] [cursor=pointer]:
                - generic [ref=f39e580]: 
                - text: Add to cart
            - generic [ref=f39e581]:
              - heading "Rs. 850" [level=2] [ref=f39e582]
              - paragraph [ref=f39e583]: Pure Cotton Neon Green Tshirt
              - generic [ref=f39e584] [cursor=pointer]:
                - generic [ref=f39e585]: 
                - text: Add to cart
          - list [ref=f39e587]:
            - listitem [ref=f39e588]:
              - link " View Product" [ref=f39e589] [cursor=pointer]:
                - /url: /product_details/31
                - generic [ref=f39e590]: 
                - text: View Product
        - generic [ref=f39e592]:
          - generic [ref=f39e593]:
            - generic [ref=f39e594]:
              - img "ecommerce website products" [ref=f39e595]
              - heading "Rs. 799" [level=2] [ref=f39e596]
              - paragraph [ref=f39e597]: Soft Stretch Jeans
              - generic [ref=f39e598] [cursor=pointer]:
                - generic [ref=f39e599]: 
                - text: Add to cart
            - generic [ref=f39e600]:
              - heading "Rs. 799" [level=2] [ref=f39e601]
              - paragraph [ref=f39e602]: Soft Stretch Jeans
              - generic [ref=f39e603] [cursor=pointer]:
                - generic [ref=f39e604]: 
                - text: Add to cart
          - list [ref=f39e606]:
            - listitem [ref=f39e607]:
              - link " View Product" [ref=f39e608] [cursor=pointer]:
                - /url: /product_details/33
                - generic [ref=f39e609]: 
                - text: View Product
        - generic [ref=f39e611]:
          - generic [ref=f39e612]:
            - generic [ref=f39e613]:
              - img "ecommerce website products" [ref=f39e614]
              - heading "Rs. 1200" [level=2] [ref=f39e615]
              - paragraph [ref=f39e616]: Regular Fit Straight Jeans
              - generic [ref=f39e617] [cursor=pointer]:
                - generic [ref=f39e618]: 
                - text: Add to cart
            - generic [ref=f39e619]:
              - heading "Rs. 1200" [level=2] [ref=f39e620]
              - paragraph [ref=f39e621]: Regular Fit Straight Jeans
              - generic [ref=f39e622] [cursor=pointer]:
                - generic [ref=f39e623]: 
                - text: Add to cart
          - list [ref=f39e625]:
            - listitem [ref=f39e626]:
              - link " View Product" [ref=f39e627] [cursor=pointer]:
                - /url: /product_details/35
                - generic [ref=f39e628]: 
                - text: View Product
        - generic [ref=f39e630]:
          - generic [ref=f39e631]:
            - generic [ref=f39e632]:
              - img "ecommerce website products" [ref=f39e633]
              - heading "Rs. 1400" [level=2] [ref=f39e634]
              - paragraph [ref=f39e635]: Grunt Blue Slim Fit Jeans
              - generic [ref=f39e636] [cursor=pointer]:
                - generic [ref=f39e637]: 
                - text: Add to cart
            - generic [ref=f39e638]:
              - heading "Rs. 1400" [level=2] [ref=f39e639]
              - paragraph [ref=f39e640]: Grunt Blue Slim Fit Jeans
              - generic [ref=f39e641] [cursor=pointer]:
                - generic [ref=f39e642]: 
                - text: Add to cart
          - list [ref=f39e644]:
            - listitem [ref=f39e645]:
              - link " View Product" [ref=f39e646] [cursor=pointer]:
                - /url: /product_details/37
                - generic [ref=f39e647]: 
                - text: View Product
        - generic [ref=f39e649]:
          - generic [ref=f39e650]:
            - generic [ref=f39e651]:
              - img "ecommerce website products" [ref=f39e652]
              - heading "Rs. 2300" [level=2] [ref=f39e653]
              - paragraph [ref=f39e654]: Rose Pink Embroidered Maxi Dress
              - generic [ref=f39e655] [cursor=pointer]:
                - generic [ref=f39e656]: 
                - text: Add to cart
            - generic [ref=f39e657]:
              - heading "Rs. 2300" [level=2] [ref=f39e658]
              - paragraph [ref=f39e659]: Rose Pink Embroidered Maxi Dress
              - generic [ref=f39e660] [cursor=pointer]:
                - generic [ref=f39e661]: 
                - text: Add to cart
          - list [ref=f39e663]:
            - listitem [ref=f39e664]:
              - link " View Product" [ref=f39e665] [cursor=pointer]:
                - /url: /product_details/38
                - generic [ref=f39e666]: 
                - text: View Product
        - generic [ref=f39e668]:
          - generic [ref=f39e669]:
            - generic [ref=f39e670]:
              - img "ecommerce website products" [ref=f39e671]
              - heading "Rs. 3000" [level=2] [ref=f39e672]
              - paragraph [ref=f39e673]: Cotton Silk Hand Block Print Saree
              - generic [ref=f39e674] [cursor=pointer]:
                - generic [ref=f39e675]: 
                - text: Add to cart
            - generic [ref=f39e676]:
              - heading "Rs. 3000" [level=2] [ref=f39e677]
              - paragraph [ref=f39e678]: Cotton Silk Hand Block Print Saree
              - generic [ref=f39e679] [cursor=pointer]:
                - generic [ref=f39e680]: 
                - text: Add to cart
          - list [ref=f39e682]:
            - listitem [ref=f39e683]:
              - link " View Product" [ref=f39e684] [cursor=pointer]:
                - /url: /product_details/39
                - generic [ref=f39e685]: 
                - text: View Product
        - generic [ref=f39e687]:
          - generic [ref=f39e688]:
            - generic [ref=f39e689]:
              - img "ecommerce website products" [ref=f39e690]
              - heading "Rs. 3500" [level=2] [ref=f39e691]
              - paragraph [ref=f39e692]: Rust Red Linen Saree
              - generic [ref=f39e693] [cursor=pointer]:
                - generic [ref=f39e694]: 
                - text: Add to cart
            - generic [ref=f39e695]:
              - heading "Rs. 3500" [level=2] [ref=f39e696]
              - paragraph [ref=f39e697]: Rust Red Linen Saree
              - generic [ref=f39e698] [cursor=pointer]:
                - generic [ref=f39e699]: 
                - text: Add to cart
          - list [ref=f39e701]:
            - listitem [ref=f39e702]:
              - link " View Product" [ref=f39e703] [cursor=pointer]:
                - /url: /product_details/40
                - generic [ref=f39e704]: 
                - text: View Product
        - generic [ref=f39e706]:
          - generic [ref=f39e707]:
            - generic [ref=f39e708]:
              - img "ecommerce website products" [ref=f39e709]
              - heading "Rs. 5000" [level=2] [ref=f39e710]
              - paragraph [ref=f39e711]: Beautiful Peacock Blue Cotton Linen Saree
              - generic [ref=f39e712] [cursor=pointer]:
                - generic [ref=f39e713]: 
                - text: Add to cart
            - generic [ref=f39e714]:
              - heading "Rs. 5000" [level=2] [ref=f39e715]
              - paragraph [ref=f39e716]: Beautiful Peacock Blue Cotton Linen Saree
              - generic [ref=f39e717] [cursor=pointer]:
                - generic [ref=f39e718]: 
                - text: Add to cart
          - list [ref=f39e720]:
            - listitem [ref=f39e721]:
              - link " View Product" [ref=f39e722] [cursor=pointer]:
                - /url: /product_details/41
                - generic [ref=f39e723]: 
                - text: View Product
        - generic [ref=f39e725]:
          - generic [ref=f39e726]:
            - generic [ref=f39e727]:
              - img "ecommerce website products" [ref=f39e728]
              - heading "Rs. 1400" [level=2] [ref=f39e729]
              - paragraph [ref=f39e730]: Lace Top For Women
              - generic [ref=f39e731] [cursor=pointer]:
                - generic [ref=f39e732]: 
                - text: Add to cart
            - generic [ref=f39e733]:
              - heading "Rs. 1400" [level=2] [ref=f39e734]
              - paragraph [ref=f39e735]: Lace Top For Women
              - generic [ref=f39e736] [cursor=pointer]:
                - generic [ref=f39e737]: 
                - text: Add to cart
          - list [ref=f39e739]:
            - listitem [ref=f39e740]:
              - link " View Product" [ref=f39e741] [cursor=pointer]:
                - /url: /product_details/42
                - generic [ref=f39e742]: 
                - text: View Product
        - generic [ref=f39e744]:
          - generic [ref=f39e745]:
            - generic [ref=f39e746]:
              - img "ecommerce website products" [ref=f39e747]
              - heading "Rs. 1389" [level=2] [ref=f39e748]
              - paragraph [ref=f39e749]: GRAPHIC DESIGN MEN T SHIRT - BLUE
              - generic [ref=f39e750] [cursor=pointer]:
                - generic [ref=f39e751]: 
                - text: Add to cart
            - generic [ref=f39e752]:
              - heading "Rs. 1389" [level=2] [ref=f39e753]
              - paragraph [ref=f39e754]: GRAPHIC DESIGN MEN T SHIRT - BLUE
              - generic [ref=f39e755] [cursor=pointer]:
                - generic [ref=f39e756]: 
                - text: Add to cart
          - list [ref=f39e758]:
            - listitem [ref=f39e759]:
              - link " View Product" [ref=f39e760] [cursor=pointer]:
                - /url: /product_details/43
                - generic [ref=f39e761]: 
                - text: View Product
      - generic [ref=f39e762]:
        - heading "recommended items" [level=2] [ref=f39e763]
        - generic [ref=f39e764]:
          - generic [ref=f39e765]:
            - text:   
            - generic:
              - generic [ref=f39e769]:
                - img "ecommerce website products" [ref=f39e770]
                - heading "Rs. 1500" [level=2] [ref=f39e771]
                - paragraph [ref=f39e772]: Stylish Dress
                - generic [ref=f39e773] [cursor=pointer]:
                  - generic [ref=f39e774]: 
                  - text: Add to cart
              - generic [ref=f39e778]:
                - img "ecommerce website products" [ref=f39e779]
                - heading "Rs. 600" [level=2] [ref=f39e780]
                - paragraph [ref=f39e781]: Winter Top
                - generic [ref=f39e782] [cursor=pointer]:
                  - generic [ref=f39e783]: 
                  - text: Add to cart
              - generic [ref=f39e787]:
                - img "ecommerce website products" [ref=f39e788]
                - heading "Rs. 400" [level=2] [ref=f39e789]
                - paragraph [ref=f39e790]: Summer White Top
                - generic [ref=f39e791] [cursor=pointer]:
                  - generic [ref=f39e792]: 
                  - text: Add to cart
          - link "" [ref=f39e793] [cursor=pointer]:
            - /url: "#recommended-item-carousel"
          - link "" [ref=f39e795] [cursor=pointer]:
            - /url: "#recommended-item-carousel"
  - contentinfo [ref=f39e797]:
    - generic [ref=f39e802]:
      - heading "Subscription" [level=2] [ref=f39e803]
      - generic [ref=f39e804]:
        - textbox "Your email address" [ref=f39e805]
        - button "" [ref=f39e806] [cursor=pointer]
        - paragraph [ref=f39e808]: Get the most recent updates from our site and be updated your self...
    - paragraph [ref=f39e812]: Copyright © 2021 All rights reserved
  - text: 
```

# Test source

```ts
  1  | import type { APIRequestContext, APIResponse } from '@playwright/test';
  2  | import type {
  3  |   AccountRequest,
  4  |   ApiMessageResponse,
  5  |   ApiResult,
  6  |   BrandsResponse,
  7  |   Credentials,
  8  |   ProductsResponse,
  9  |   UserDetailResponse
  10 | } from './types';
  11 | 
  12 | export class AutomationExerciseApi {
  13 |   constructor(private readonly request: APIRequestContext) {}
  14 | 
  15 |   async getProducts(): Promise<ApiResult<ProductsResponse>> {
  16 |     return this.parse(await this.request.get('/api/productsList'));
  17 |   }
  18 | 
  19 |   async postProducts(): Promise<ApiResult<ApiMessageResponse>> {
  20 |     return this.parse(await this.request.post('/api/productsList'));
  21 |   }
  22 | 
  23 |   async getBrands(): Promise<ApiResult<BrandsResponse>> {
  24 |     return this.parse(await this.request.get('/api/brandsList'));
  25 |   }
  26 | 
  27 |   async putBrands(): Promise<ApiResult<ApiMessageResponse>> {
  28 |     return this.parse(await this.request.put('/api/brandsList'));
  29 |   }
  30 | 
  31 |   async searchProducts(searchProduct: string): Promise<ApiResult<ProductsResponse>> {
  32 |     return this.parse(await this.request.post('/api/searchProduct', {
  33 |       form: { search_product: searchProduct }
  34 |     }));
  35 |   }
  36 | 
  37 |   async searchProductsWithoutTerm(): Promise<ApiResult<ApiMessageResponse>> {
  38 |     return this.parse(await this.request.post('/api/searchProduct'));
  39 |   }
  40 | 
  41 |   async verifyLogin(credentials: Credentials): Promise<ApiResult<ApiMessageResponse>> {
  42 |     return this.parse(await this.request.post('/api/verifyLogin', {
  43 |       form: credentials
  44 |     }));
  45 |   }
  46 | 
  47 |   async verifyLoginWithoutEmail(password: string): Promise<ApiResult<ApiMessageResponse>> {
  48 |     return this.parse(await this.request.post('/api/verifyLogin', {
  49 |       form: { password }
  50 |     }));
  51 |   }
  52 | 
  53 |   async deleteVerifyLogin(): Promise<ApiResult<ApiMessageResponse>> {
  54 |     return this.parse(await this.request.delete('/api/verifyLogin'));
  55 |   }
  56 | 
  57 |   async createAccount(account: AccountRequest): Promise<ApiResult<ApiMessageResponse>> {
  58 |     return this.parse(await this.request.post('/api/createAccount', { form: account }));
  59 |   }
  60 | 
  61 |   async deleteAccount(credentials: Credentials): Promise<ApiResult<ApiMessageResponse>> {
  62 |     return this.parse(await this.request.delete('/api/deleteAccount', {
  63 |       form: credentials
  64 |     }));
  65 |   }
  66 | 
  67 |   async updateAccount(account: AccountRequest): Promise<ApiResult<ApiMessageResponse>> {
  68 |     return this.parse(await this.request.put('/api/updateAccount', { form: account }));
  69 |   }
  70 | 
  71 |   async getUserDetailByEmail(email: string): Promise<ApiResult<UserDetailResponse>> {
  72 |     return this.parse(await this.request.get('/api/getUserDetailByEmail', {
  73 |       params: { email }
  74 |     }));
  75 |   }
  76 | 
  77 |   private async parse<T>(response: APIResponse): Promise<ApiResult<T>> {
  78 |     return {
  79 |       status: response.status(),
> 80 |       body: await response.json() as T
     |             ^ SyntaxError: Unexpected token '<', "<html><hea"... is not valid JSON
  81 |     };
  82 |   }
  83 | }
  84 | 
```