import { Prop, raw, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ID } from 'src/core/types/uuid';
import { Song as SongEntity } from '../../entities/song.entity';
import { Document } from 'mongoose';

@Schema()
export class Song extends Document<ID> {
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
    return {
      id: this._id,
      title: this.title,
      artist: this.artist,
      writers: this.writers,
      album: this.album,
      year: this.year,
      monthlyPlayCounts: this.monthlyPlayCounts,
    };
  }
}

export const SongSchema = SchemaFactory.createForClass(Song);

SongSchema.loadClass(Song);
