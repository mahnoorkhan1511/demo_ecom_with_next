'use client'
import { Input, InputLabel, TextField, Typography, FormControl, Button } from "@mui/material";
import { useState } from "react";
import { addProduct } from "../../actions/product";

export default function ProductForm(){
  const [priceInCents, setPriceInCents] = useState<number>(0)
  return <>
    <form action={addProduct}>
      <div className="flex flex-col items-center gap-3">
      <TextField id="name" name="name" label="Name" variant="outlined" sx={{width:"80%"}} required/>
      <TextField
          id="description"
          label="description"
          name="description"
          multiline
          rows={4}
          defaultValue=""
          sx={{width:"80%"}}
          required
        />
      <TextField type="number" name="priceInCents" id="priceInCents" label="Price In Cents" variant="outlined" required sx={{width:"80%"}} onChange={e => setPriceInCents(Number(e.target.value)/100 || 0)}/>
      <Typography sx={{color:"gray", textAlign: "left", width: "80%"}}>{`$${priceInCents}`}</Typography>
      {/* <FormControl> */}
        <div className="flex flex-col  w-[80%]">
          <InputLabel htmlFor="file-input">
            Upload File
          </InputLabel>
          <TextField type="file" id="file-input" name= "file" variant="outlined" required  />
        </div>
        <div className="flex flex-col  w-[80%]">
          <InputLabel htmlFor="image-input">
            Upload Image
          </InputLabel>
          <TextField type="file" id="image-input" name="image" variant="outlined" required />
        </div>
        {/* </FormControl> */}
        <Button type="submit" variant="contained" sx={{ mt: 2 }}>
          Add
        </Button>
      </div>
    </form>
  </>
}