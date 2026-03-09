//our class and constructor setting our values for our object data types
class HashMap{
    constructor(){
        this.loadFactor = 0.75;
        //capacity size 16 to represent our buckets
        this.capacity = 16;
        this.buckets  = new Array(this.capacity).fill(null);
    }
    keys(){
        const result = [];
        for (let bucket of this.buckets){
            if(bucket !== null){
                result.push(bucket[0]);
            }
        }
        return result;
    }
    set(key,value){
        const index=this.hash(key);
        //key/value
        this.buckets[index]=[key,value];
    }

    //odin implementatiom
    //takes a hash key and produces a has code with it
 hash(key){
        let hashCode = 0;
        const primeNumber = 31;

        for (let i = 0; i<key.length; i++){
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
            hashCode %= this.capacity;
        } //then we return hashcode
        return hashCode;
    }
    //get didnt work for me
    get(key){
        const index = this.hash(key);
        const bucket = this.buckets[index];
        if (bucket === null) return null;

        if(bucket[0]=== key){
            return bucket[1];
        }
        return null;
    }
    has(key)
{
     const index = this.hash(key);
        const bucket = this.buckets[index];
        if (bucket === null) return false;
    return bucket[0] === key;

}
//now we implement remove(key)
remove(key){
    const index = this.hash(key);
        const bucket = this.buckets[index];
        if (bucket === null) return false;
    if (bucket[0]=== key){
        this.buckets[index]=null;
        return true;
    }
    return false;
}
//count how many entries exist for our hases
length(){
    let count =0; //start at 0
    for(let bucket of this.buckets){
        if (bucket !== null){
            count++;
        }
    }
    return count;
}
values() {
  const result = [];

  for (let bucket of this.buckets) {
    if (bucket !== null) {
      result.push(bucket[1]);
    }
  }

  return result;
}
//couldnt get my entries to work so i skipped it
//clear everything
clear() {
    this.buckets = new Array(this.capacity).fill(null);
}
}
module.exports = HashMap;