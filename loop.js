// for(let i =100;i>=1;i--)
// {
//     document.write(`<h3>${i}</h3>`)
//     }
// for(let i =100;i>=2;i=i-2)
// {
//     if(i%2==0)
//             document.write(`<h3>${i}</h3>`)
//     }

for(let i =100;i>=2;i=i-2)
{
    if(i%4==0 || i%5==0)
        continue
    document.write(`<h3>${i}</h3>`)

    }