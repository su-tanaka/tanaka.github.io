/* */
const myImage = document.querySelector("img");

myImage.onclick = () =>{
    const mySrc = myImage.getAttribute("src");
    if(mySrc == "images/ペンギン.png"){
      myImage.setAttribute("src","images/dance-penguin.png");
    }else{
      myImage.setAttribute("src","images/ペンギン.png");
    }
};

/* 名前を入力させる処理*/
let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName(){
  const myName = prompt("あなたの名前を入力してください");
  if(!myName){
    /*再入力  `(バッククォート) じゃないと｛｝がうまく機能しない*/
    setUserName();
  }else{
  localStorage.setItem("name", myName);
  myHeading.textContent =`ペンギンはかわいいよ、${myName}さん、特にアデリーが好きかもしれない。`;

  }
}
/*温煦陸のイベントハンドラー処理 */
myButton.onclick = () =>{
  setUserName();
};