import { useState } from "react"

export const QRCode = () => {
  const[img, setImg]=useState("");
  const[loading, setLoading] = useState(false);
  const[qrdata, setQRdata] = useState("");
  const[qrsize,setQRSize] = useState("");

  async function generateQR() {
    try {
      const url = `https://api.qrserver.com/v1/create-qr-code/?size=${qrsize}x${qrsize}&data=${encodeURIComponent(qrdata)}`;
      setImg(url);
    }
    catch(error) {
      console.log("Error in generating QR Code",error);
    }
    finally {
      setLoading(false)
    }
  }

  function downloadQR() {
    fetch(img)
    .then((response) => response.blob())
    .then((blob) => {
      const link=document.createElement("a");
      link.href=URL.createObjectURL(blob);
      link.download = "QRCode.jpg";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    })
    .catch((error) => {
      console.error("Error downloading QR Code ", error);
    });
  }

  return (
    <div>
      <div className="APP">
      <h1>QR CODE GENERATOR</h1>
      {loading && <p>Please Wait..</p> }
      {img && <img src={img} className="QR" /> }
      <div>
        <label htmlFor="dataInput" className="DataInput">Data for QR Code: </label>
        <input type="text" value={qrdata} id="dataInput" placeholder="Enter a Data for QR Code"  onChange={(e) => (setQRdata(e.target.value))}></input><br></br>
        <label htmlFor="sampleInput" className="DataInput">Image Size (eg., 150): </label>
        <input type="text" value={qrsize} id="sampleInput" placeholder="Enter an Image Size" onChange={(e) => (setQRSize(e.target.value))}></input>
        <br></br>
        <button className="genButton" onClick={generateQR}>Generate QR Code</button>
        <button className="downButton" onClick={downloadQR}>Download QR Code</button>
      </div>
      <p className="Footer">@Designed by <a href="http://localhost:5173/">Mohan Prasanth</a></p>
    </div>
    </div>
  )
}
