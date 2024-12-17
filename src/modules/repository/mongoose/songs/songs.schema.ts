import { Prop, raw, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Song as SongEntity } from 'src/modules/music/songs/entities/song.entity';
import { Document } from 'mongoose';

@Schema()
export class Song extends Document {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  artist: string;

  @Prop({ required: true })
  writers: string[];

  @Prop({ required: true })
  album: string;

  @Prop({ required: true })
  year: number;

  @Prop(
    raw({
      type: Map,
      of: Number,
      required: true,
    }),
  )
  monthlyPlayCounts: Map<string, number>;

  mapToEntity(): SongEntity {
    return new SongEntity(
      String(this._id),
      this.title,
      this.artist,
      this.writers,
      this.album,
      this.year,
      Object.fromEntries(this.monthlyPlayCounts),
    );
  }
}

export const SongSchema = SchemaFactory.createForClass(Song);

SongSchema.loadClass(Song);
