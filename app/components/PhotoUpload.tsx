import { init } from 'next/dist/compiled/webpack/webpack';
import React from 'react'

export default function PhotoUpload() {

  return (
    <div> photo ---
        <input type="file" accept="image/*" />
    </div>
  )
}