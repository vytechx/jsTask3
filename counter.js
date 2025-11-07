let count = document.getElementById('count').textContent = 0;

export function increment(){
    count += 1;
    document.getElementById('count').textContent = count;
}

export function reset(){
    count = 0;
    document.getElementById('count').textContent = count;
}