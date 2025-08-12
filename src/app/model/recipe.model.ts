//structure

export class Recipe {
  constructor(
    public id?: number,
    public recipeName?: string,
    public cuisine?: string,
    public ingredients?: string,
    public description?: string,
    public src?: string // public src?: string // <-- Add this line
  ) {}
} // structure or Type Shape

// injectable ? dependency ? -- Observable ? -- state change & publish ?
